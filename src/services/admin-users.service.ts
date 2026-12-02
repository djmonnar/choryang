import "server-only";

import { getAdminFirestore } from "@/lib/firebase/admin";
import type { ChoryangUser } from "@/types/user";

/**
 * 관리자 명단: Firestore `admins` 컬렉션.
 * 문서 ID = 네이버 로그인 계정의 이메일(소문자) 또는 사이트 회원번호(users 문서 ID).
 * 문서에 `disabled: true`를 넣으면 지우지 않고도 권한을 끌 수 있습니다.
 */
const ADMINS = "admins";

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
