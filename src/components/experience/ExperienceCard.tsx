import { ArrowUpRight, CalendarCheck } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";
import { formatPrice } from "@/lib/utils/format";
import { withBasePath } from "@/lib/utils/publicPath";
import type { Product } from "@/types/product";
import { productCategoryLabels, seasonLabels } from "@/types/product";

export function ExperienceCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  const status = product.bookingEnabled ? (product.priceType === "inquiry" ? "문의필요" : "예약가능") : "안내전용";
  const detailHref = `/experiences/${product.id}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_18px_40px_-28px_rgba(15,46,29,0.55)] ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_50px_-28px_rgba(15,46,29,0.6)]">
      <Link href={detailHref} className="relative block overflow-hidden" aria-label={`${product.name} 자세히 보기`}>
        <img
          src={withBasePath(product.imageUrl)}
          alt={product.name}
          loading="lazy"
          className={cn(
            "w-full object-cover transition duration-700 group-hover:scale-105",
            compact ? "aspect-[4/3]" : "aspect-[16/10]",
          )}
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/35 to-transparent" aria-hidden />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-leaf backdrop-blur">
            {productCategoryLabels[product.category]}
          </span>
          <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-river backdrop-blur">
            {seasonLabels[product.season]}
          </span>
        </div>
        <span
          className={cn(
            "absolute right-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-bold",
            status === "예약가능"
              ? "bg-leaf text-white"
              : status === "문의필요"
                ? "bg-sun text-forest"
                : "bg-white/90 text-muted",
          )}
        >
          {status}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-xl font-bold text-ink">
          <Link href={detailHref} className="hover:text-leaf">
            {product.name}
          </Link>
        </h3>
        {!compact ? <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">{product.description}</p> : null}
        <p className="mt-auto pt-3 text-[15px] font-bold text-leaf">{formatPrice(product)}</p>
        <div className="mt-4 flex gap-2">
          <Link
            href={product.bookingEnabled ? `/reservation?productId=${product.id}` : "/stay-food"}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-leaf px-4 py-2.5 text-sm font-bold text-white transition hover:bg-forest-soft"
          >
            <CalendarCheck className="h-4 w-4" /> {product.bookingEnabled ? "예약하기" : "문의하기"}
          </Link>
          <Link
            href={detailHref}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-ink transition hover:border-leaf hover:text-leaf"
            aria-label={`${product.name} 상세 보기`}
          >
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
