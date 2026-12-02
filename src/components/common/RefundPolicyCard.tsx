import { ReceiptText } from "lucide-react";
import Link from "next/link";
import { refundPolicy } from "@/data/siteSettings";
import { cn } from "@/lib/utils/cn";

/** 체험·숙박 공통 취소·환불 규정 (상품 상세·숙박 안내·예약 화면에서 함께 씁니다) */
export function RefundPolicyCard({ className }: { className?: string }) {
  return (
    <section
      aria-labelledby="refund-policy-title"
      className={cn("rounded-2xl bg-white p-6 ring-1 ring-line", className)}
    >
      <div className="flex items-center gap-3">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-leaf-soft text-leaf">
          <ReceiptText className="h-5 w-5" aria-hidden />
        </span>
        <div>
          <h2 id="refund-policy-title" className="font-bold text-ink">
            {refundPolicy.title}
          </h2>
          <p className="text-xs text-muted">{refundPolicy.scope}</p>
        </div>
      </div>
      <dl className="mt-4 divide-y divide-line overflow-hidden rounded-xl ring-1 ring-line">
        {refundPolicy.tiers.map((tier) => (
          <div key={tier.when} className="flex items-center justify-between gap-4 bg-cream/60 px-4 py-3 text-sm">
            <dt className="text-ink">{tier.when}</dt>
            <dd className="shrink-0 font-bold text-leaf">{tier.refund}</dd>
          </div>
        ))}
      </dl>
      <ul className="mt-4 grid gap-1.5 text-xs leading-5 text-muted">
        {refundPolicy.notes.map((note) => (
          <li key={note}>· {note}</li>
        ))}
      </ul>
      <Link href="/terms#refund" className="mt-3 inline-block text-xs font-bold text-river hover:underline">
        이용약관에서 자세히 보기
      </Link>
    </section>
  );
}
