"use client";

import { useEffect, useState } from "react";
import { ExperienceCard } from "@/components/experience/ExperienceCard";
import { listPublicProducts } from "@/services/catalog.service";
import type { Product } from "@/types/product";

const featuredProductIds = ["daseulgi-fish", "hangwa", "acorn-rice-cake", "gochujang"] as const;

export function FeaturedExperiences() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    listPublicProducts()
      .then((data) => {
        if (!isMounted) return;
        const productsById = new Map(data.map((product) => [product.id, product]));
        setProducts(
          featuredProductIds
            .map((id) => productsById.get(id))
            .filter((product): product is Product => Boolean(product?.bookingEnabled)),
        );
      })
      .catch((caught) => {
        if (!isMounted) return;
        setError(caught instanceof Error ? caught.message : "대표 체험을 불러오지 못했습니다.");
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="h-[26rem] animate-pulse rounded-2xl bg-sand/70" />
        ))}
      </div>
    );
  }

  if (error) {
    return <p className="mt-8 rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>;
  }

  if (products.length === 0) {
    return (
      <p className="mt-8 rounded-lg bg-[#f8f1e3] px-4 py-3 text-sm font-semibold text-[#5f675a]">
        현재 노출 중인 대표 체험이 없습니다.
      </p>
    );
  }

  return (
    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => (
        <ExperienceCard key={product.id} product={product} compact />
      ))}
    </div>
  );
}
