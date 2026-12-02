import { CalendarCheck, Clock3, Leaf, Phone, Tag, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/common/PageHero";
import { PhotoGallery } from "@/components/common/PhotoGallery";
import { RefundPolicyCard } from "@/components/common/RefundPolicyCard";
import { VideoCard } from "@/components/common/VideoCard";
import { productGalleries } from "@/data/media";
import { getExperienceVideo } from "@/data/videos";
import { seedProducts } from "@/data/seedProducts";
import { managerPhone } from "@/data/siteSettings";
import { formatPrice } from "@/lib/utils/format";
import { productCategoryLabels, seasonLabels } from "@/types/product";

export function generateStaticParams() {
  return seedProducts.map((product) => ({ id: product.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const product = seedProducts.find((item) => item.id === id);
  return product ? { title: product.name, description: product.description } : {};
}

export default async function ExperienceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = seedProducts.find((item) => item.id === id);
  if (!product) notFound();

  const gallery = productGalleries[product.id];
  const video = getExperienceVideo(product.id);
  const facts = [
    { icon: Tag, label: "가격", value: formatPrice(product), accent: true },
    {
      icon: Users,
      label: "대상",
      value: product.preschoolAllowed === false ? "성인, 청소년" : "성인, 청소년, 유치원생",
    },
    { icon: Clock3, label: "소요시간", value: `${product.durationMinutes ?? 90}분` },
    { icon: Leaf, label: "운영계절", value: seasonLabels[product.season] },
  ];

  return (
    <main>
      <PageHero
        eyebrow={productCategoryLabels[product.category]}
        title={product.name}
        description={product.description}
        image={product.imageUrl}
      />

      <section className="section-shell grid gap-8 py-14 sm:py-20 lg:grid-cols-[1fr_22rem] lg:items-start">
        <div>
          <dl className="grid gap-3 sm:grid-cols-2">
            {facts.map(({ icon: Icon, label, value, accent }) => (
              <div key={label} className="flex items-start gap-3.5 rounded-2xl bg-white p-5 ring-1 ring-line">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-leaf-soft text-leaf">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <dt className="text-xs font-semibold text-muted">{label}</dt>
                  <dd className={accent ? "mt-0.5 font-bold text-leaf" : "mt-0.5 font-bold text-ink"}>{value}</dd>
                </div>
              </div>
            ))}
          </dl>
          {video ? <VideoCard video={video} className="mt-5" /> : null}
          <div className="mt-5 rounded-2xl bg-sand/70 p-6 text-sm leading-7 text-[#5f4f33]">
            <p className="font-bold text-ink">준비물 · 유의사항</p>
            <p className="mt-2">{product.caution}</p>
            <p className="mt-1">체험은 계절 및 마을 사정에 따라 변동될 수 있습니다.</p>
          </div>
          <RefundPolicyCard className="mt-5" />
          {gallery ? (
            <div className="mt-12">
              <h2 className="font-serif text-2xl font-bold text-ink sm:text-3xl">{product.name} 사진</h2>
              <PhotoGallery photos={gallery} showCaptions className="mt-6 grid-cols-2 md:grid-cols-3" />
            </div>
          ) : null}
        </div>

        <aside className="rounded-3xl bg-white p-6 shadow-[0_24px_50px_-34px_rgba(15,46,29,0.6)] ring-1 ring-line lg:sticky lg:top-28">
          <p className="text-xs font-semibold text-muted">{productCategoryLabels[product.category]}</p>
          <p className="mt-1 font-serif text-2xl font-bold text-ink">{product.name}</p>
          <p className="mt-3 text-lg font-bold text-leaf">{formatPrice(product)}</p>
          <Link
            href={product.bookingEnabled ? `/reservation?productId=${product.id}` : "/stay-food"}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-leaf px-5 py-3.5 font-bold text-white transition hover:bg-forest-soft"
          >
            <CalendarCheck className="h-5 w-5" /> {product.bookingEnabled ? "예약하기" : "문의하기"}
          </Link>
          <a
            href={`tel:${managerPhone.replace(/-/g, "")}`}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-bold text-ink transition hover:border-leaf hover:text-leaf"
          >
            <Phone className="h-4 w-4" /> 전화 문의 {managerPhone}
          </a>
          <p className="mt-4 text-xs leading-5 text-muted">예약은 사무장님 확인과 입금·결제 확인 후 최종 확정됩니다.</p>
        </aside>
      </section>
    </main>
  );
}
