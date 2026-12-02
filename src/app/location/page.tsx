import type { Metadata } from "next";
import { CalendarCheck, Car, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { NaverMap } from "@/components/common/NaverMap";
import { PageHero } from "@/components/common/PageHero";
import { managerPhone, siteSettings } from "@/data/siteSettings";

export const metadata: Metadata = {
  title: "오시는 길",
  description: `다슬기초량마을 오시는 길: ${siteSettings.address}`,
};

const villageLocation = { lat: 35.1060526, lng: 127.9235548 };

export default function LocationPage() {
  return (
    <main>
      <PageHero
        eyebrow="Location"
        title="오시는 길"
        description={siteSettings.address}
        image="/images/choryang/gallery/p398.webp"
      />
      <section className="section-shell py-14 sm:py-20">
        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="overflow-hidden rounded-3xl bg-white p-2 shadow-[0_24px_50px_-34px_rgba(15,46,29,0.6)] ring-1 ring-line">
            <NaverMap
              lat={villageLocation.lat}
              lng={villageLocation.lng}
              title="다슬기초량마을"
              address={siteSettings.address}
              className="min-h-[26rem] rounded-2xl"
            />
          </div>
          <aside className="flex flex-col gap-4">
            {[
              { icon: MapPin, title: "주소", text: siteSettings.address },
              { icon: Car, title: "주차", text: "마을 방문객 주차 가능 여부는 예약 확정 시 안내드립니다." },
              { icon: Phone, title: "문의", text: `${siteSettings.managerName} ${managerPhone}` },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-line">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-leaf-soft text-leaf">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="font-bold text-ink">{title}</p>
                  <p className="mt-1 text-sm leading-6 text-muted">{text}</p>
                </div>
              </div>
            ))}
            <div className="mt-auto grid grid-cols-2 gap-2">
              <a
                href={`tel:${managerPhone.replace(/-/g, "")}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-leaf px-4 py-3 font-bold text-leaf transition hover:bg-leaf-soft"
              >
                <Phone className="h-4 w-4" /> 전화하기
              </a>
              <Link
                href="/reservation"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-leaf px-4 py-3 font-bold text-white transition hover:bg-forest-soft"
              >
                <CalendarCheck className="h-4 w-4" /> 예약 신청
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
