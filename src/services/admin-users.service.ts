import "server-only";

import { FieldValue } from "firebase-admin/firestore";
import { getAdminFirestore } from "@/lib/firebase/admin";
import type { ChoryangUser } from "@/types/user";

/**
 * 관리자 명단: Firestore `admins` 컬렉션.
 * 문서 ID = 네이버 로그인 계정의 이메일(소문자) 또는 사이트 회원번호(users 문서 ID).
 * 문서에 `disabled: true`를 넣으면 지우지 않고도 권한을 끌 수 있습니다.
 */
const ADMINS = "admins";
const USERS = "users";
const ADMIN_LOGS = "adminLogs";

export interface AdminEntry {
  id: string;
  memo: string;
  disabled: boolean;
  createdAt?: string;
  createdBy?: string;
  updatedAt?: string;
  /** 이 이메일·회원번호로 사이트에 로그인한 적이 있는 회원 */
  member: { name: string; email?: string } | null;
}

export function adminDocIdCandidates(user: Pick<ChoryangUser, "id" | "email">) {
  const ids = [user.id];
  const email = user.email?.trim().toLowerCase();
  if (email) ids.push(email);
  return ids;
}

/** 이 회원이 관리자 명단에 있으면 그 문서 ID를, 없으면 null을 돌려줍니다. */
export async function findAdminDocIdForUser(user: Pick<ChoryangUser, "id" | "email">) {
  const db = getAdminFirestore();
  const snapshots = await db.getAll(...adminDocIdCandidates(user).map((id) => db.collection(ADMINS).doc(id)));
  const match = snapshots.find((snapshot) => snapshot.exists && snapshot.get("disabled") !== true);
  return match?.id ?? null;
}

export async function isAdminDocActive(adminDocId: string) {
  const snapshot = await getAdminFirestore().collection(ADMINS).doc(adminDocId).get();
  return snapshot.exists && snapshot.get("disabled") !== true;
}

/** 입력한 이메일·회원번호를 admins 문서 ID로 바꿉니다. 이메일은 소문자로 맞춥니다. */
export function normalizeAdminDocId(raw: unknown) {
  const value = typeof raw === "string" ? raw.trim() : "";
  if (!value) throw new Error("이메일 또는 회원번호를 입력해 주세요.");
  const id = value.includes("@") ? value.toLowerCase() : value;
  if (/\s/.test(id)) throw new Error("공백 없이 입력해 주세요.");
  if (id.length > 200 || id.includes("/") || id === "." || id === ".." || /^__.*__$/.test(id)) {
    throw new Error("사용할 수 없는 값입니다. 이메일 또는 회원번호를 확인해 주세요.");
  }
  if (id.includes("@") && !/^[^@]+@[^@]+\.[^@]+$/.test(id)) throw new Error("이메일 형식을 확인해 주세요.");
  return id;
}

async function writeAdminLog(action: string, targetId: string, details: Record<string, unknown>) {
  await getAdminFirestore()
    .collection(ADMIN_LOGS)
    .add({ action, targetId, details, createdAt: new Date().toISOString(), createdAtServer: FieldValue.serverTimestamp() });
}

async function findMember(adminDocId: string): Promise<AdminEntry["member"]> {
  const users = getAdminFirestore().collection(USERS);
  let user: ChoryangUser | undefined;
  if (adminDocId.includes("@")) {
    // emailLower는 다음 로그인부터 저장되므로, 아직 없는 회원은 email 그대로도 찾아봅니다.
    for (const field of ["emailLower", "email"]) {
      user = (await users.where(field, "==", adminDocId).limit(1).get()).docs[0]?.data() as ChoryangUser | undefined;
      if (user) break;
    }
  } else {
    user = (await users.doc(adminDocId).get()).data() as ChoryangUser | undefined;
  }
  if (!user) return null;
  return { name: user.name || user.nickname || "네이버 회원", email: user.email || undefined };
}

export async function listAdmins(): Promise<AdminEntry[]> {
  const snapshot = await getAdminFirestore().collection(ADMINS).get();
  const admins = await Promise.all(
    snapshot.docs.map(async (doc) => ({
      id: doc.id,
      memo: typeof doc.get("memo") === "string" ? doc.get("memo") : "",
      disabled: doc.get("disabled") === true,
      createdAt: doc.get("createdAt") ?? undefined,
      createdBy: doc.get("createdBy") ?? undefined,
      updatedAt: doc.get("updatedAt") ?? undefined,
      member: await findMember(doc.id).catch(() => null),
    })),
  );
  return admins.sort((a, b) => (a.createdAt ?? "").localeCompare(b.createdAt ?? ""));
}

/** 관리자 추가. 이미 있으면 메모를 바꾸고 다시 사용 상태로 돌립니다. */
export async function addAdmin(input: { id: unknown; memo?: unknown }, actor: string) {
  const id = normalizeAdminDocId(input.id);
  const memo = typeof input.memo === "string" ? input.memo.trim().slice(0, 100) : "";
  const ref = getAdminFirestore().collection(ADMINS).doc(id);
  const now = new Date().toISOString();
  const existing = await ref.get();
  await ref.set(
    {
      memo,
      disabled: false,
      updatedAt: now,
      updatedBy: actor,
      ...(existing.exists ? {} : { createdAt: now, createdBy: actor }),
    },
    { merge: true },
  );
  await writeAdminLog(existing.exists ? "admin.enable" : "admin.add", id, { memo, by: actor });
  return { id, created: !existing.exists };
}

/**
 * 관리자 중지·다시 사용·삭제. 본인은 중지·삭제할 수 없고,
 * 사용 중인 관리자가 한 명도 남지 않게 되는 변경도 막습니다.
 */
export async function changeAdmin(
  input: { id: unknown; action: "disable" | "enable" | "delete" },
  actor: { email: string; adminDocId?: string },
) {
  const id = normalizeAdminDocId(input.id);
  if (input.action !== "enable" && actor.adminDocId === id) {
    throw new Error("지금 로그인한 본인 계정은 중지하거나 삭제할 수 없습니다. 다른 관리자에게 요청해 주세요.");
  }

  const db = getAdminFirestore();
  const ref = db.collection(ADMINS).doc(id);
  await db.runTransaction(async (transaction) => {
    const snapshot = await transaction.get(ref);
    if (!snapshot.exists) throw new Error("관리자 명단에 없는 계정입니다.");

    const removesActive = input.action !== "enable" && snapshot.get("disabled") !== true;
    if (removesActive) {
      const all = await transaction.get(db.collection(ADMINS));
      const othersActive = all.docs.filter((doc) => doc.id !== id && doc.get("disabled") !== true).length;
      if (othersActive === 0) throw new Error("사용 중인 관리자가 한 명도 남지 않게 되어 진행할 수 없습니다.");
    }

    if (input.action === "delete") transaction.delete(ref);
    else
      transaction.set(
        ref,
        { disabled: input.action === "disable", updatedAt: new Date().toISOString(), updatedBy: actor.email },
        { merge: true },
      );
  });
  await writeAdminLog(`admin.${input.action}`, id, { by: actor.email });
  return { id, action: input.action };
}
