import type { Metadata } from "next";
import { ChevronRight, Pin } from "lucide-react";
import Link from "next/link";
import { PageHero } from "@/components/common/PageHero";
import { seedNotices } from "@/data/seedNotices";

export const metadata: Metadata = {
  title: "공지사항",
  description: "다슬기초량마을 운영 일정, 준비물, 단체 예약 안내입니다.",
};

export default function NoticesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Notices"
        title="공지사항"
        description="운영 일정, 준비물, 단체 예약 안내를 확인해 주세요."
        image="/images/choryang/gallery/p327.webp"
      />
      <section className="section-shell py-14 sm:py-20">
        <ul className="overflow-hidden rounded-3xl bg-white ring-1 ring-line">
          {seedNotices.map((notice) => (
            <li key={notice.id} className="border-b border-line last:border-b-0">
              <Link
                href={`/notices/${notice.id}`}
                className="group flex items-center gap-4 p-6 transition hover:bg-cream sm:p-7"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {notice.pinned ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-leaf px-2.5 py-1 text-[11px] font-bold text-white">
                        <Pin className="h-3 w-3" aria-hidden /> 고정
                      </span>
                    ) : null}
                    <h2 className="font-serif text-xl font-bold text-ink group-hover:text-leaf">{notice.title}</h2>
                  </div>
                  <p className="mt-2 line-clamp-1 text-sm text-muted">{notice.content}</p>
                </div>
                <ChevronRight
                  className="h-5 w-5 shrink-0 text-muted transition group-hover:translate-x-1 group-hover:text-leaf"
                  aria-hidden
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
