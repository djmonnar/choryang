"use client";

import { Loader2, ShieldCheck, ShieldOff, Trash2, UserPlus } from "lucide-react";
import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { ProtectedRoute } from "@/components/admin/auth";

interface AdminEntry {
  id: string;
  memo: string;
  disabled: boolean;
  createdAt?: string;
  createdBy?: string;
  member: { name: string; email?: string } | null;
}

type AdminAction = "disable" | "enable" | "delete";

function formatDate(value?: string) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleDateString("ko-KR");
}

async function requestJson<T>(input: string, init?: RequestInit) {
  const response = await fetch(input, {
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  const data = (await response.json().catch(() => ({}))) as T & { error?: string };
  if (!response.ok) throw new Error(data.error || "요청을 처리하지 못했습니다.");
  return data;
}

function AdminManager() {
  const [admins, setAdmins] = useState<AdminEntry[]>([]);
  const [selfId, setSelfId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);
  const [newId, setNewId] = useState("");
  const [memo, setMemo] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    requestJson<{ admins: AdminEntry[]; selfId: string | null }>("/api/admin/admins")
      .then((data) => {
        if (!active) return;
        setAdmins(data.admins);
        setSelfId(data.selfId);
      })
      .catch((caught: Error) => active && setError(caught.message))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [reloadKey]);

  function reload() {
    setLoading(true);
    setReloadKey((key) => key + 1);
  }

  async function addAdmin(event: React.FormEvent) {
    event.preventDefault();
    setBusy("add");
    setError("");
    setMessage("");
    try {
      const { result } = await requestJson<{ result: { id: string; created: boolean } }>("/api/admin/admins", {
        method: "POST",
        body: JSON.stringify({ id: newId, memo }),
      });
      setMessage(
        result.created
          ? `${result.id} 계정을 관리자로 추가했어요. 이 계정으로 ‘네이버 계정으로 관리자 로그인’을 하면 바로 들어올 수 있어요.`
          : `${result.id} 계정의 메모를 바꾸고 사용 상태로 돌렸어요.`,
      );
      setNewId("");
      setMemo("");
      reload();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "관리자를 추가하지 못했습니다.");
    } finally {
      setBusy(null);
    }
  }

  async function changeAdmin(entry: AdminEntry, action: AdminAction) {
    const label = entry.member?.name ? `${entry.member.name} (${entry.id})` : entry.id;
    const confirmText = {
      disable: `${label} 계정의 관리자 권한을 잠시 중지할까요? 나중에 ‘다시 사용’으로 되돌릴 수 있어요.`,
      enable: `${label} 계정의 관리자 권한을 다시 켤까요?`,
      delete: `${label} 계정을 관리자 명단에서 삭제할까요? 다시 쓰려면 새로 추가해야 해요.`,
    }[action];
    if (!window.confirm(confirmText)) return;

    setBusy(`${action}:${entry.id}`);
    setError("");
    setMessage("");
    try {
      await requestJson("/api/admin/admins", { method: "PATCH", body: JSON.stringify({ id: entry.id, action }) });
      setMessage(
        { disable: "관리자 권한을 중지했어요.", enable: "관리자 권한을 다시 켰어요.", delete: "관리자 명단에서 삭제했어요." }[
          action
        ],
      );
      reload();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "관리자 정보를 바꾸지 못했습니다.");
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="grid gap-5">
      <form onSubmit={addAdmin} className="rounded-lg border border-[#e4d9c5] bg-white p-5 shadow-sm">
        <h2 className="flex items-center gap-2 text-lg font-black">
          <UserPlus className="h-5 w-5 text-[#24573a]" /> 관리자 추가
        </h2>
        <p className="mt-1 text-sm leading-6 text-[#5c675f]">
          추가할 분이 <b>/admin/login</b>에서 ‘네이버 계정으로 관리자 로그인’을 누르면, 그 계정의 이메일과 회원번호가
          화면에 나와요. 그 값을 받아 아래에 넣어 주세요.
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-[minmax(0,1fr)_14rem_auto] md:items-end">
          <label className="grid min-w-0 gap-1 text-sm font-bold">
            네이버 계정 이메일 또는 회원번호
            <input
              value={newId}
              onChange={(event) => setNewId(event.target.value)}
              placeholder="example@naver.com"
              autoComplete="off"
              className="w-full min-w-0 rounded-md border border-[#d6cab5] px-3 py-2.5 font-normal"
            />
          </label>
          <label className="grid min-w-0 gap-1 text-sm font-bold">
            메모 (선택)
            <input
              value={memo}
              onChange={(event) => setMemo(event.target.value)}
              placeholder="예: 사무장님"
              maxLength={100}
              className="w-full min-w-0 rounded-md border border-[#d6cab5] px-3 py-2.5 font-normal"
            />
          </label>
          <button
            type="submit"
            disabled={busy !== null || !newId.trim()}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#24573a] px-5 py-2.5 text-sm font-black text-white disabled:opacity-60"
          >
            {busy === "add" ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus className="h-4 w-4" />} 추가
          </button>
        </div>
      </form>

      {error ? <p className="rounded-md bg-red-50 px-4 py-3 text-sm font-bold text-red-700">{error}</p> : null}
      {message ? <p className="rounded-md bg-[#e9f5ee] px-4 py-3 text-sm font-bold text-[#24573a]">{message}</p> : null}

      <section className="rounded-lg border border-[#e4d9c5] bg-white shadow-sm">
        <div className="flex items-center justify-between gap-3 border-b border-[#e4d9c5] px-5 py-4">
          <h2 className="flex items-center gap-2 text-lg font-black">
            <ShieldCheck className="h-5 w-5 text-[#24573a]" /> 관리자 명단
          </h2>
          <span className="text-sm font-bold text-[#5c675f]">
            사용 중 {admins.filter((entry) => !entry.disabled).length}명
          </span>
        </div>

        {loading ? (
          <p className="flex items-center gap-2 px-5 py-6 text-sm text-[#5c675f]">
            <Loader2 className="h-4 w-4 animate-spin" /> 불러오는 중…
          </p>
        ) : admins.length === 0 ? (
          <p className="px-5 py-6 text-sm text-[#5c675f]">등록된 관리자가 없어요.</p>
        ) : (
          <ul className="divide-y divide-[#efe6d6]">
            {admins.map((entry) => {
              const isSelf = entry.id === selfId;
              const rowBusy = busy?.endsWith(`:${entry.id}`);
              return (
                <li key={entry.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-2 font-bold">
                      <span className="break-all">{entry.member?.name || entry.memo || entry.id}</span>
                      {isSelf ? (
                        <span className="rounded-full bg-[#e9f5ee] px-2 py-0.5 text-xs text-[#24573a]">나</span>
                      ) : null}
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs ${entry.disabled ? "bg-[#f3ece0] text-[#8a6d3b]" : "bg-[#e6f2f6] text-[#1e7894]"}`}
                      >
                        {entry.disabled ? "중지됨" : "사용 중"}
                      </span>
                    </p>
                    <p className="mt-0.5 break-all font-mono text-xs text-[#5c675f]">{entry.id}</p>
                    <p className="mt-1 text-xs text-[#5c675f]">
                      {[
                        entry.memo && entry.member ? `메모: ${entry.memo}` : "",
                        entry.member ? "" : "아직 이 계정으로 로그인한 적 없음",
                        entry.createdAt ? `추가 ${formatDate(entry.createdAt)}${entry.createdBy ? ` · ${entry.createdBy}` : ""}` : "",
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    {entry.disabled ? (
                      <button
                        type="button"
                        disabled={busy !== null}
                        onClick={() => changeAdmin(entry, "enable")}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#24573a] px-3 py-2 text-xs font-bold text-[#24573a] disabled:opacity-50"
                      >
                        <ShieldCheck className="h-4 w-4" /> 다시 사용
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={busy !== null || isSelf}
                        title={isSelf ? "본인 계정은 중지할 수 없어요" : undefined}
                        onClick={() => changeAdmin(entry, "disable")}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#d6cab5] px-3 py-2 text-xs font-bold disabled:opacity-50"
                      >
                        <ShieldOff className="h-4 w-4" /> 중지
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={busy !== null || isSelf}
                      title={isSelf ? "본인 계정은 삭제할 수 없어요" : undefined}
                      onClick={() => changeAdmin(entry, "delete")}
                      className="inline-flex items-center gap-1.5 rounded-md border border-red-200 px-3 py-2 text-xs font-bold text-red-700 disabled:opacity-50"
                    >
                      {rowBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />} 삭제
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
        <p className="border-t border-[#e4d9c5] px-5 py-3 text-xs leading-5 text-[#5c675f]">
          중지·삭제는 바로 적용돼요. 본인 계정은 중지·삭제할 수 없고, 사용 중인 관리자가 한 명도 남지 않게 되는
          변경도 막혀 있어요.
        </p>
      </section>
    </div>
  );
}

export default function AdminAdminsPage() {
  return (
    <ProtectedRoute>
      <AdminShell title="관리자 관리">
        <AdminManager />
      </AdminShell>
    </ProtectedRoute>
  );
}
