import { MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { WaveDivider } from "@/components/common/WaveDivider";
import { businessIdentity } from "@/data/businessIdentity";
import { managerPhone, siteSettings } from "@/data/siteSettings";
import { withBasePath } from "@/lib/utils/publicPath";

const linkGroups: Array<{ title: string; links: Array<[string, string]> }> = [
  {
    title: "마을",
    links: [
      ["마을소개", "/about"],
      ["체험상품", "/experiences"],
      ["숙박·식사", "/stay-food"],
      ["영상", "/videos"],
      ["공지사항", "/notices"],
    ],
  },
  {
    title: "예약",
    links: [
      ["예약신청", "/reservation"],
      ["예약조회", "/reservation/check"],
      ["내 정보/예약", "/mypage"],
      ["오시는 길", "/location"],
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative text-white">
      <WaveDivider className="text-forest" />
      <div className="bg-forest">
        <div className="section-shell grid gap-10 pb-12 pt-6 md:grid-cols-[1.4fr_0.7fr_0.7fr_1.2fr]">
          <div>
            <Link href="/" className="inline-block rounded-2xl bg-white p-2" aria-label="다슬기초량마을 홈">
              <img
                src={withBasePath("/images/choryang/choryang-logo-wordmark.png")}
                alt="다슬기초량마을"
                width={666}
                height={375}
                className="h-auto w-56 object-contain"
              />
            </Link>
            <p className="mt-5 font-serif text-xl font-bold leading-snug">맑은 초량강 곁, 다슬기초량마을</p>
            <p className="mt-2 text-sm leading-6 text-white/65">청정 초량강과 함께하는 사천 농촌체험 휴양마을</p>
          </div>
          {linkGroups.map((group) => (
            <div key={group.title}>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9fd3c0]">{group.title}</p>
              <ul className="mt-4 grid gap-2.5 text-sm text-white/80">
                {group.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="transition hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9fd3c0]">문의</p>
            <p className="mt-4 flex items-start gap-2 text-sm leading-6 text-white/80">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sun" aria-hidden /> {siteSettings.address}
            </p>
            <p className="mt-2 flex items-start gap-2 text-sm leading-6 text-white/80">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sun" aria-hidden /> {siteSettings.managerName}{" "}
              {managerPhone}
            </p>
            <a
              href={`tel:${managerPhone.replace(/-/g, "")}`}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-forest transition hover:bg-sand"
            >
              <Phone className="h-4 w-4" /> 전화로 문의하기
            </a>
          </div>
        </div>
        {businessIdentity ? (
          <section aria-labelledby="footer-business-title" className="border-t border-white/10">
            <div className="section-shell py-6 text-xs leading-6 text-white/60">
              <h2 id="footer-business-title" className="mb-1.5 font-bold text-white/85">
                사업자 정보
              </h2>
              <p className="flex flex-wrap gap-x-4 gap-y-0.5">
                <span className="break-keep">상호: {businessIdentity.businessName}</span>
                <span>대표자: {businessIdentity.representativeName}</span>
                <span>사업자등록번호: {businessIdentity.businessRegistrationNumber}</span>
                {businessIdentity.mailOrderRegistration ? (
                  <span>통신판매업 신고번호: {businessIdentity.mailOrderRegistration}</span>
                ) : null}
                <span className="break-keep">사업장 주소: {businessIdentity.businessAddress}</span>
                <span>
                  사업장 전화:{" "}
                  <a
                    href={`tel:${businessIdentity.businessPhone}`}
                    className="underline underline-offset-4 hover:text-white"
                  >
                    {businessIdentity.businessPhone}
                  </a>
                </span>
                {businessIdentity.supportEmail ? (
                  <span className="break-words">고객 문의 이메일: {businessIdentity.supportEmail}</span>
                ) : null}
                <span>호스팅 서비스 제공자: Vercel Inc.</span>
              </p>
            </div>
          </section>
        ) : null}
        <div className="border-t border-white/10">
          <div className="section-shell flex flex-wrap items-center justify-between gap-3 pb-28 pt-6 text-xs text-white/55 sm:pb-8">
            <p>© {new Date().getFullYear()} 다슬기초량마을. All rights reserved.</p>
            <nav className="flex gap-4" aria-label="정책">
              <Link href="/privacy" className="hover:text-white">
                개인정보처리방침
              </Link>
              <Link href="/terms" className="hover:text-white">
                이용약관
              </Link>
              <Link href="/terms#refund" className="hover:text-white">
                취소·환불 규정
              </Link>
              <Link href="/admin" className="hover:text-white">
                관리자
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
