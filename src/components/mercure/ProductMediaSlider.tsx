"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { TouchEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Item } from "./InnerPages";

export type ProductMedia =
  | { type: "image"; src: string; alt?: string }
  | { type: "video"; src: string; poster?: string; alt?: string };

// Optional product-specific media overrides. Ordinary photo galleries are
// supplied by the catalogue item; never substitute unrelated images.
export const productGalleries: Record<string, ProductMedia[]> = {};

export function mediaForProduct(item: Item): ProductMedia[] {
  const configured = productGalleries[item.name];
  if (configured?.length) return configured;
  if (item.gallery?.length) return item.gallery.map((src, index) => ({type:"image",src,alt:`${item.name}, view ${index + 1}`}));
  return [{type:"image",src:item.image,alt:item.name}];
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
  const [videoFailed, setVideoFailed] = useState(false);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    setIndex(0);
    setVideoFailed(false);
  }, [item.name]);

  useEffect(() => {
    setVideoFailed(false);
  }, [index]);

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

  const active = slides[index] ?? slides[0];
  const renderPhoto = (src: string, alt: string, zoom = false) => {
    const photoClass = "h-full w-full object-center " + (item.category === "terrain" ? "object-cover" : "object-contain") + (zoom ? " transition-transform duration-700 group-hover/slider:scale-[1.025]" : "");
    if (item.category === "terrain") {
      // The supplied camera originals are 5–8 MB each. Serve appropriately sized
      // images on demand, while retaining the original assets and image framing.
      return <Image fill src={src} alt={alt} loading={eager ? "eager" : "lazy"}
        sizes={onOpen ? "(max-width: 1023px) 50vw, (max-width: 1680px) 25vw, 400px" : "(max-width: 710px) 100vw, 650px"}
        className={photoClass} />;
    }
    return <img loading={eager ? "eager" : "lazy"} src={src} alt={alt} className={photoClass} />;
  };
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
            <div className="relative h-full w-full">
              {videoFailed ? (
                <div className="relative h-full w-full">
                  <img
                    src={active.poster || item.image}
                    alt={active.alt || item.name}
                    className="h-full w-full object-cover object-center"
                  />
                  <span className="absolute bottom-12 left-3 bg-[#FFF9F1]/90 px-3 py-2 text-[10px] text-[#462B16]">
                    Preview video unavailable
                  </span>
                </div>
              ) : (
                <video
                  key={active.src}
                  src={active.src}
                  poster={active.poster}
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  onError={() => setVideoFailed(true)}
                  className="h-full w-full object-cover object-center"
                  aria-label={active.alt || `${item.name} video`}
                />
              )}
              <span className="pointer-events-none absolute left-3 top-3 bg-[#FFF9F1]/90 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#462B16]">
                Sample video · Demo only
              </span>
            </div>
          ) : onOpen ? (
            <button
              type="button"
              onClick={onOpen}
              aria-label={`View details for ${item.name}`}
              className="relative block h-full w-full cursor-zoom-in"
            >
              {renderPhoto(active.src, active.alt || item.name, true)}
            </button>
          ) : (
            renderPhoto(active.src, active.alt || item.name)
          )}
        </motion.div>
      </AnimatePresence>

      {slides.length > 1 && (
        <>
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
