"use client";

import { useEffect, useRef, useState } from "react";
import type { TouchEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Item } from "./InnerPages";

export type ProductMedia =
  | { type: "image"; src: string; alt?: string }
  | { type: "video"; src: string; poster?: string; alt?: string };

// Replace or extend individual entries with approved product photography and film.
// Example: "Marmo Island Kitchen": [
//   { type: "image", src: "/images/products/marmo/front.jpg" },
//   { type: "image", src: "/images/products/marmo/detail.jpg" },
//   { type: "video", src: "/videos/products/marmo.mp4", poster: "/images/products/marmo/front.jpg" },
// ],
// Until approved assets arrive, a material study is the second slide.
// No unrelated stock footage is presented as product video.
export const productGalleries: Record<string, ProductMedia[]> = {};

const materialImages: Record<string, string> = {
  modular: "/lovable/assets/detail-marble.jpg",
  lighting: "/lovable/assets/detail-brass.jpg",
  sculpt: "/lovable/assets/detail-walnut.jpg",
  terrain: "/lovable/assets/detail-teak.jpg",
  "soft-furnishings": "/lovable/assets/detail-linen.jpg",
};

export function mediaForProduct(item: Item): ProductMedia[] {
  const configured = productGalleries[item.name];
  if (configured?.length) return configured;
  const material = materialImages[item.category];
  return [
    { type: "image", src: item.image, alt: item.name },
    ...(material && material !== item.image
      ? [{ type: "image" as const, src: material, alt: `${item.category} material detail` }]
      : []),
  ];
}

type Props = {
  item: Item;
  className?: string;
  onOpen?: () => void;
  eager?: boolean;
};

export default function ProductMediaSlider({ item, className = "", onOpen, eager = false }: Props) {
  const slides = mediaForProduct(item);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    setIndex(0);
  }, [item.name]);

  const move = (delta: number) => {
    if (slides.length < 2) return;
    setDirection(delta);
    setIndex((value) => (value + delta + slides.length) % slides.length);
  };

  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchX.current = event.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchX.current === null) return;
    const difference = touchX.current - (event.changedTouches[0]?.clientX ?? touchX.current);
    touchX.current = null;
    if (Math.abs(difference) > 45) move(difference > 0 ? 1 : -1);
  };

  const active = slides[index];
  return (
    <div
      className={`group/slider relative aspect-[4/5] w-full overflow-hidden bg-[#EFE8D9] ${className}`}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      data-lenis-prevent-touch
      aria-label={`${item.name} gallery, ${index + 1} of ${slides.length}`}
    >
      <AnimatePresence initial={false} mode="wait" custom={direction}>
        <motion.div
          key={`${item.name}-${index}`}
          custom={direction}
          initial={{ opacity: 0, x: direction * 22 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -direction * 22 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          {active.type === "video" ? (
            <video
              key={active.src}
              src={active.src}
              poster={active.poster}
              controls
              playsInline
              preload="metadata"
              className="h-full w-full object-contain"
              aria-label={active.alt || `${item.name} video`}
            />
          ) : onOpen ? (
            <button
              type="button"
              onClick={onOpen}
              aria-label={`View details for ${item.name}`}
              className="block h-full w-full cursor-zoom-in"
            >
              <img
                loading={eager ? "eager" : "lazy"}
                src={active.src}
                alt={active.alt || item.name}
                className="h-full w-full object-contain transition-transform duration-700 group-hover/slider:scale-[1.025]"
              />
            </button>
          ) : (
            <img
              loading={eager ? "eager" : "lazy"}
              src={active.src}
              alt={active.alt || item.name}
              className="h-full w-full object-contain"
            />
          )}
        </motion.div>
      </AnimatePresence>

      {slides.length > 1 && (
        <>
          <button
            type="button"
            aria-label={`Previous media for ${item.name}`}
            onClick={() => move(-1)}
            className="absolute left-3 top-1/2 z-20 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-[#462B16]/15 bg-[#FFF9F1]/90 text-[#462B16] shadow-sm transition-colors hover:bg-[#FFF9F1] sm:h-10 sm:w-10"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            aria-label={`Next media for ${item.name}`}
            onClick={() => move(1)}
            className="absolute right-3 top-1/2 z-20 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-[#462B16]/15 bg-[#FFF9F1]/90 text-[#462B16] shadow-sm transition-colors hover:bg-[#FFF9F1] sm:h-10 sm:w-10"
          >
            <span aria-hidden="true">→</span>
          </button>
          <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#FFF9F1]/90 px-3 py-2">
            {slides.map((slide, i) => (
              <button
                key={slide.src + i}
                type="button"
                aria-label={`Show media ${i + 1} for ${item.name}`}
                aria-current={index === i ? "true" : undefined}
                onClick={() => {
                  setDirection(i >= index ? 1 : -1);
                  setIndex(i);
                }}
                className={`h-1.5 rounded-full transition-all duration-300 ${index === i ? "w-5 bg-[#855B2B]" : "w-1.5 bg-[#855B2B]/35"}`}
              />
            ))}
          </div>
        </>
      )}
      <span className="pointer-events-none absolute right-3 top-3 z-20 bg-[#FFF9F1]/85 px-2 py-1 text-[10px] tabular-nums tracking-[.1em] text-[#462B16]">
        {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
      </span>
    </div>
  );
}
