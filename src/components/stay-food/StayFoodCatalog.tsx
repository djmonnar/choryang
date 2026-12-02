"use client";

import { useEffect, useState } from "react";
import { CalendarCheck, Images, Loader2, Phone } from "lucide-react";
import Link from "next/link";
import { SectionHeader } from "@/components/common/SectionHeader";
import { productGalleries } from "@/data/media";
import { siteSettings } from "@/data/siteSettings";
import { formatPrice } from "@/lib/utils/format";
import { withBasePath } from "@/lib/utils/publicPath";
import { listPublicProducts } from "@/services/catalog.service";
import type { Product } from "@/types/product";

function ProductCard({ product, reservable }: { product: Product; reservable: boolean }) {
  const gallery = productGalleries[product.id];
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_18px_40px_-28px_rgba(15,46,29,0.55)] ring-1 ring-line">
      <div className="relative overflow-hidden">
        <img
          src={withBasePath(product.imageUrl)}
          alt={product.name}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <span
          className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-bold ${reservable ? "bg-leaf text-white" : "bg-white/90 text-muted"}`}
        >
          {reservable ? "예약 가능" : "전화 문의"}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-xl font-bold text-ink">{product.name}</h3>
        <p className="mt-1.5 font-bold text-leaf">{formatPrice(product)}</p>
        <p className="mt-3 text-sm leading-6 text-muted">{product.description}</p>
        {gallery ? (
          <Link
            href={`/experiences/${product.id}`}
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-river hover:underline"
          >
            <Images className="h-4 w-4" /> 객실 사진 {gallery.length}장 보기
          </Link>
        ) : null}
        <div className="mt-auto pt-5">
          {reservable ? (
            <Link
              href={`/reservation?productId=${product.id}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-leaf px-4 py-3 font-bold text-white transition hover:bg-forest-soft"
            >
              <CalendarCheck className="h-5 w-5" /> 숙박 예약하기
            </Link>
          ) : (
            <a
              href={`tel:${siteSettings.managerPhone.replace(/-/g, "")}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-leaf px-4 py-3 font-bold text-leaf transition hover:bg-leaf-soft"
            >
              <Phone className="h-5 w-5" /> 식사 문의하기
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function StayFoodCatalog() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    listPublicProducts()
      .then((data) => {
        if (mounted) setProducts(data);
      })
      .catch((caught) => {
        if (mounted) setError(caught instanceof Error ? caught.message : "숙박·식사 정보를 불러오지 못했습니다.");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  if (loading)
    return (
      <p className="mt-8 flex items-center gap-2 rounded-2xl bg-white p-5 font-bold ring-1 ring-line">
        <Loader2 className="h-5 w-5 animate-spin" /> 숙박·식사 정보를 불러오는 중입니다.
      </p>
    );
  if (error) return <p className="mt-8 rounded-2xl bg-red-50 p-5 font-bold text-red-700">{error}</p>;

  const rooms = products.filter((product) => product.category === "stay_info" && product.bookingEnabled);
  const foods = products.filter((product) => product.category === "food_info");

  return (
    <>
      <section className="mt-10" id="stay">
        <SectionHeader
          align="left"
          eyebrow="Stay"
          title="초량마을 숙박"
          description="객실별 운영 날짜와 남은 객실을 확인한 뒤 체험과 함께 예약할 수 있습니다."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {rooms.map((product) => (
            <ProductCard key={product.id} product={product} reservable />
          ))}
        </div>
      </section>

      <section className="mt-20 scroll-mt-28" id="food">
        <SectionHeader
          align="left"
          eyebrow="Menu"
          title="식사와 단품 메뉴"
          description="식사는 온라인 예약을 받지 않습니다. 인원과 메뉴를 정한 뒤 사무장님께 문의해 주세요."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {foods.map((product) => (
            <ProductCard key={product.id} product={product} reservable={false} />
          ))}
        </div>
      </section>
    </>
  );
}
