import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { seedNotices } from "@/data/seedNotices";

export function generateStaticParams() {
  return seedNotices.map((notice) => ({ id: notice.id }));
}

export default async function NoticeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const notice = seedNotices.find((item) => item.id === id);
  if (!notice) notFound();
  return (
    <main className="section-shell py-12 sm:py-16">
      <Link href="/notices" className="inline-flex items-center gap-2 text-sm font-bold text-muted hover:text-leaf">
        <ArrowLeft className="h-4 w-4" /> 공지사항 목록
      </Link>
      <article className="mt-5 rounded-3xl bg-white p-7 ring-1 ring-line sm:p-10">
        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-river">
          <span className="h-px w-6 bg-river/60" aria-hidden /> Notice
        </p>
        <h1 className="mt-3 font-serif text-3xl font-bold leading-snug text-ink sm:text-4xl">{notice.title}</h1>
        <p className="mt-3 text-sm text-muted">{new Date(notice.createdAt).toLocaleDateString("ko-KR")}</p>
        <div className="mt-8 whitespace-pre-wrap border-t border-line pt-8 leading-8 text-[#3f4a42]">
          {notice.content}
        </div>
      </article>
    </main>
  );
}
