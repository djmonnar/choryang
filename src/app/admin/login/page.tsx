"use client";

import { Check, Copy, ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { loginAdmin } from "@/components/admin/auth";
import { NaverMark } from "@/components/common/NaverLoginButton";
import type { PublicUser } from "@/types/user";

const firebaseProjectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
const firebaseConsoleUrl = firebaseProjectId
  ? `https://console.firebase.google.com/project/${firebaseProjectId}/firestore`
  : "https://console.firebase.google.com/";

function CopyValue({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex items-center justify-between gap-3 rounded-md border border-[#d6cab5] bg-white px-3 py-2">
      <div className="min-w-0">
        <p className="text-xs font-bold text-[#687166]">{label}</p>
        <p className="truncate font-mono text-sm">{value}</p>
      </div>
      <button
        type="button"
        className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#d6cab5] px-2.5 py-1.5 text-xs font-bold"
        onClick={() => {
          navigator.clipboard?.writeText(value).then(() => setCopied(true), () => null);
        }}
      >
        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} {copied ? "복사됨" : "복사"}
      </button>
    </div>
  );
}

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secret, setSecret] = useState("");
  const [error, setError] = useState("");
  const [naverStatus, setNaverStatus] = useState<string | null>(null);
  const [naverUser, setNaverUser] = useState<PublicUser | null>(null);

  useEffect(() => {
    const status = new URLSearchParams(window.location.search).get("naver");
    setNaverStatus(status);
    if (status !== "not-admin") return;
    fetch("/api/auth/me", { credentials: "include" })
      .then((response) => response.json() as Promise<{ user: PublicUser | null }>)
      .then((data) => setNaverUser(data.user))
      .catch(() => setNaverUser(null));
  }, []);

  async function switchNaverAccount() {
    await fetch("/api/auth/logout", { method: "POST", credentials: "include" }).catch(() => null);
    window.location.href = "/api/admin/naver";
  }

  return (
    <main className="section-shell py-14">
      <div className="mx-auto max-w-md rounded-lg border border-[#e4d9c5] bg-white p-7 shadow-sm">
        <p className="text-sm font-bold text-[#1e7894]">Admin</p>
        <h1 className="mt-2 text-3xl font-black">관리자 로그인</h1>
        <p className="mt-3 text-sm leading-6 text-[#687166]">
          관리자로 등록된 네이버 계정으로 로그인합니다. 관리자 명단은 Firebase의 <b>admins</b> 컬렉션에서 관리해요.
        </p>

        <a
          href="/api/admin/naver"
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-md bg-[#03C75A] px-4 py-3.5 font-bold text-white"
        >
          <NaverMark className="h-4 w-4" /> 네이버 계정으로 관리자 로그인
        </a>

        {naverStatus === "error" ? (
          <p className="mt-4 rounded-md bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
            관리자 명단을 확인하지 못했어요. 잠시 뒤 다시 시도해 주세요.
          </p>
        ) : null}

        {naverStatus === "not-admin" ? (
          <section className="mt-5 rounded-md border border-[#e2a73b]/50 bg-[#fdf6e7] p-4 text-sm leading-6">
            <p className="font-black">이 네이버 계정은 아직 관리자로 등록되지 않았어요.</p>
            {naverUser ? (
              <p className="mt-1 text-[#4b544d]">
                현재 로그인: {naverUser.name || naverUser.nickname || "네이버 회원"}
                {naverUser.email ? ` (${naverUser.email})` : ""}
              </p>
            ) : null}
            <p className="mt-3 text-[#4b544d]">
              <b>이미 관리자가 있으면</b> 아래 이메일을 그 관리자에게 보내 ‘관리자 관리’ 화면에서 추가해 달라고 하세요.
              <br />
              <b>첫 관리자라면</b> Firebase 콘솔에서 직접 등록합니다.
            </p>
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-[#4b544d]">
              <li>
                <a href={firebaseConsoleUrl} target="_blank" rel="noreferrer" className="font-bold text-[#1e7894] underline">
                  Firebase 콘솔 <ExternalLink className="inline h-3.5 w-3.5" />
                </a>{" "}
                → Firestore Database → 데이터
              </li>
              <li>
                <b>admins</b> 컬렉션을 엽니다 (없으면 ‘컬렉션 시작’ → 컬렉션 ID에 <b>admins</b>)
              </li>
              <li>‘문서 추가’ → 문서 ID에 아래 값 중 하나를 붙여 넣기</li>
              <li>필드 하나 추가 (예: memo = 대표 관리자) → 저장</li>
              <li>이 화면에서 다시 ‘네이버 계정으로 관리자 로그인’</li>
            </ol>
            {naverUser ? (
              <div className="mt-3 grid gap-2">
                {naverUser.email ? <CopyValue label="이메일 (문서 ID로 쓰기 좋아요)" value={naverUser.email.toLowerCase()} /> : null}
                <CopyValue label="회원번호" value={naverUser.id} />
              </div>
            ) : null}
            <button type="button" onClick={switchNaverAccount} className="mt-3 text-sm font-bold text-[#24573a] underline">
              다른 네이버 계정으로 로그인
            </button>
          </section>
        ) : null}

        <details className="mt-6 border-t border-[#e4d9c5] pt-4">
          <summary className="cursor-pointer text-sm font-bold text-[#687166]">비밀키로 로그인 (Vercel에 ADMIN_SECRET이 있을 때)</summary>
          <form
            className="mt-3"
            onSubmit={async (event) => {
              event.preventDefault();
              if (await loginAdmin({ email, password, secret })) {
                router.push("/admin");
              } else {
                setError("관리자 계정을 확인해 주세요.");
              }
            }}
          >
            <label className="block text-sm font-bold">관리자 비밀키</label>
            <input
              type="password"
              value={secret}
              onChange={(event) => setSecret(event.target.value)}
              className="mt-2 w-full rounded-md border border-[#d6cab5] px-3 py-3"
            />
            <label className="mt-4 block text-sm font-bold">또는 이메일</label>
            <input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-2 w-full rounded-md border border-[#d6cab5] px-3 py-3"
            />
            <label className="mt-4 block text-sm font-bold">비밀번호</label>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-2 w-full rounded-md border border-[#d6cab5] px-3 py-3"
            />
            <button className="mt-5 w-full rounded-md bg-[#24573a] px-4 py-3 font-bold text-white">로그인</button>
            {error ? <p className="mt-4 text-sm font-semibold text-red-700">{error}</p> : null}
          </form>
        </details>
      </div>
    </main>
  );
}
