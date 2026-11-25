"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Lightbox from "./Lightbox";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../lib/translations";

type Category = "all" | "exterior" | "rooms" | "bathroom" | "kitchen";
type Photo = { src: string; alt: string; category: Exclude<Category, "all"> };

const photos: Photo[] = [
  ...["exterior.jpg", ...Array.from({ length: 11 }, (_, i) => `exterior${i + 1}.jpg`)].map((name, i) => ({
    src: `/images/${name}`, alt: `A-Thip House Pai exterior and garden, view ${i + 1}`, category: "exterior" as const,
  })),
  ...["570093910_122107554375056471_7287830858178467148_n.jpg", "room1.jpg", "room2.jpg", "room3.jpg", "room4.jpg", "IMG_2661.jpg", "IMG_2689.jpg"].map((name, i) => ({
    src: `/images/${name}`, alt: `A-Thip House Pai guest room, view ${i + 1}`, category: "rooms" as const,
  })),
  ...["bathroom.jpg4.jpg", "bathroom1.jpg", "bathroom2.jpg", "bathroom3.jpg.jpg", "toilet.jpg"].map((name, i) => ({
    src: `/images/${name}`, alt: `A-Thip House Pai private bathroom, view ${i + 1}`, category: "bathroom" as const,
  })),
  { src: "/images/kitchen1.jpg", alt: "Shared kitchen at A-Thip House Pai", category: "kitchen" },
];

const categories: Category[] = ["all", "exterior", "rooms", "bathroom", "kitchen"];
const labels = {
  en: { all: "All photos", exterior: "Outside", rooms: "Rooms", bathroom: "Bathroom", kitchen: "Kitchen" },
  th: { all: "ทั้งหมด", exterior: "บริเวณที่พัก", rooms: "ห้องพัก", bathroom: "ห้องน้ำ", kitchen: "ห้องครัว" },
};

export default function Gallery() {
  const { lang } = useLanguage();
  const t = translations[lang];
  const [category, setCategory] = useState<Category>("all");
  const [showAll, setShowAll] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const filtered = useMemo(() => category === "all" ? photos : photos.filter((photo) => photo.category === category), [category]);
  const visible = showAll ? filtered : filtered.slice(0, 6);

  return (
    <section id="gallery" className="section-padding bg-white">
      <div className="section-container">
        <div className="mb-6 md:mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-2">{t.galleryTitle}</h2>
          <p className="text-sm md:text-base text-gray-600">{t.gallerySubtitle}</p>
        </div>

        <div className="-mx-4 mb-5 overflow-x-auto px-4 pb-2 md:mx-0 md:px-0" aria-label={lang === "th" ? "เลือกหมวดรูปภาพ" : "Photo categories"}>
          <div className="flex w-max gap-2">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => { setCategory(item); setShowAll(false); }}
                className={`min-h-11 whitespace-nowrap rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${category === item ? "border-primary bg-primary text-white" : "border-gray-200 bg-white text-gray-700 hover:border-primary"}`}
              >
                {labels[lang][item]} <span className="ml-1 opacity-70">{item === "all" ? photos.length : photos.filter((photo) => photo.category === item).length}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-4">
          {visible.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setLightboxIndex(index)}
              aria-label={`${lang === "th" ? "ดูรูป" : "View photo"} ${index + 1} / ${filtered.length}: ${photo.alt}`}
              className={`group relative min-w-0 overflow-hidden rounded-xl bg-light text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${index === 0 ? "col-span-2 aspect-[4/3] md:aspect-[16/9]" : "aspect-square md:aspect-[4/3]"}`}
            >
              <Image src={photo.src} alt={photo.alt} fill sizes={index === 0 ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 50vw, 33vw"} className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none" priority={index === 0} />
              {index === 0 && <span className="absolute bottom-3 left-3 rounded-full bg-black/65 px-3 py-1.5 text-xs font-medium text-white">{labels[lang][photo.category]}</span>}
              {!showAll && index === 5 && filtered.length > 6 && (
                <span className="absolute inset-0 flex items-center justify-center bg-black/45 text-lg font-semibold text-white">+{filtered.length - 6} {lang === "th" ? "รูป" : "photos"}</span>
              )}
            </button>
          ))}
        </div>

        {!showAll && filtered.length > 6 && (
          <button type="button" onClick={() => setShowAll(true)} className="mt-5 min-h-12 w-full rounded-xl border border-primary px-5 font-medium text-primary transition-colors hover:bg-primary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:mx-auto md:block md:w-auto">
            {lang === "th" ? `ดูรูปทั้งหมด ${filtered.length} รูป` : `View all ${filtered.length} photos`}
          </button>
        )}
      </div>
      {lightboxIndex !== null && <Lightbox images={filtered.map((photo) => photo.src)} alts={filtered.map((photo) => photo.alt)} initialIndex={lightboxIndex} onClose={() => setLightboxIndex(null)} />}
    </section>
  );
}
