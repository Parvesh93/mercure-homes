"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useSite } from "./motion";
import { InnerLayout, products, type Item } from "./InnerPages";

type Catalogue = "products" | "services";
const categoryOptions = [
  { value: "all", label: "All pieces" },
  { value: "modular", label: "Modular" },
  { value: "lighting", label: "Miraé" },
  { value: "sculpt", label: "Sculpt" },
  { value: "terrain", label: "Terrain" },
  { value: "soft-furnishings", label: "Soft Furnishings" },
] as const;

const swatches = [
  { name: "Natural stone", image: "/lovable/assets/detail-marble.jpg" },
  { name: "Walnut", image: "/lovable/assets/detail-walnut.jpg" },
  { name: "Textiles", image: "/lovable/assets/detail-linen.jpg" },
];

function parseCategory() {
  if (typeof window === "undefined") return "all";
  const requested = new URLSearchParams(window.location.search).get("c");
  return categoryOptions.some((option) => option.value === requested) ? requested! : "all";
}

export default function CollectionsArchive() {
  const { setEnquiryOpen, setEnquirySubject } = useSite();
  const [catalogue, setCatalogue] = useState<Catalogue>("products");
  const [category, setCategory] = useState("all");
  const [selected, setSelected] = useState<Item | null>(null);

  useEffect(() => {
    const sync = () => {
      const category = parseCategory();
      setCategory(category);
      setCatalogue(new URLSearchParams(window.location.search).get("c") === "turnkey" ? "services" : "products");
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  useEffect(() => {
    if (!selected) return;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  const visible = useMemo(
    () => category === "all" ? products : products.filter((item) => item.category === category),
    [category],
  );

  const chooseCatalogue = (value: Catalogue) => {
    setCatalogue(value);
    setSelected(null);
    if (typeof window !== "undefined") {
      history.replaceState(null, "", value === "services" ? "/collections?c=turnkey" : "/collections");
    }
    if (value === "products") setCategory("all");
  };

  const chooseCategory = (value: string) => {
    setCategory(value);
    history.replaceState(null, "", value === "all" ? "/collections" : "/collections?c=" + encodeURIComponent(value));
  };

  const enquire = (name: string) => {
    setEnquirySubject(name);
    setSelected(null);
    setEnquiryOpen(true);
  };

  return (
    <InnerLayout>
      <div className="bg-[#FFF9F1] text-[#1A1A1A]">
        {/* Intro is intentionally restrained, more editorial than a traditional page hero. */}
        <section
          data-chapter
          data-theme="light"
          data-header-theme="light"
          className="relative overflow-hidden border-b border-[#462B16]/15 px-6 pb-12 pt-[clamp(150px,15vw,240px)] md:px-12 lg:px-20 lg:pb-20"
        >
          <div className="mx-auto max-w-[1680px]">
            <div className="flex items-center justify-between gap-6 text-[10px] font-semibold uppercase tracking-[.24em] text-[#855B2B]">
              <span>Mercure Homes — Archive</span>
              <span className="hidden md:inline">Furniture · Lighting · Interiors</span>
            </div>
            <div className="mt-[clamp(48px,7vw,105px)] grid gap-8 lg:grid-cols-[1fr_300px] lg:items-end">
              <div>
                <motion.h1
                  initial={{ opacity: 0, y: 35 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display text-[clamp(62px,11vw,180px)] font-normal leading-[1.08] tracking-[-.075em]"
                >
                  The <span className="font-accent italic text-[#855B2B]">collection.</span>
                </motion.h1>
              </div>
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.25 }}
                className="max-w-[320px] pb-2 text-[14px] leading-[1.8] text-[#462B16]/75"
              >
                Considered furniture, modular spaces, lighting and textiles. Designed to become entirely your own.
              </motion.p>
            </div>
          </div>
        </section>

        {/* Products and services are distinct, but share one minimal archive navigation. */}
        <div className="sticky top-16 z-40 border-b border-[#462B16]/15 bg-[#FFF9F1]/95 px-6 backdrop-blur-xl md:px-12 lg:px-20">
          <div className="mx-auto flex max-w-[1680px] items-center justify-between gap-6 py-4">
            <div className="flex items-center gap-7 sm:gap-11" role="tablist" aria-label="Collection type">
              {([
                ["products", "Products"],
                ["services", "Services"],
              ] as const).map(([key, label]) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={catalogue === key}
                  key={key}
                  onClick={() => chooseCatalogue(key)}
                  className={"relative py-2 text-[12px] uppercase tracking-[.18em] transition-colors " +
                    (catalogue === key ? "text-[#1A1A1A]" : "text-[#462B16]/40 hover:text-[#462B16]")}
                >
                  {label}
                  {catalogue === key && <span className="absolute inset-x-0 bottom-0 h-px bg-[#CAA544]" />}
                </button>
              ))}
            </div>
            <span className="hidden text-[10px] uppercase tracking-[.16em] text-[#855B2B] sm:block">
              {catalogue === "products" ? String(visible.length).padStart(2, "0") + " selected pieces" : "Made personal"}
            </span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {catalogue === "products" ? (
            <motion.section
              key="products"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.45 }}
              className="px-6 pb-28 pt-12 md:px-12 lg:px-20 lg:pt-16"
              role="tabpanel"
            >
              <div className="mx-auto max-w-[1680px]">
                <div className="mb-12 flex flex-wrap items-center gap-x-7 gap-y-4 md:mb-16" aria-label="Filter products">
                  {categoryOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => chooseCategory(option.value)}
                      aria-pressed={category === option.value}
                      className={"group inline-flex items-center gap-2 text-[11px] uppercase tracking-[.13em] transition-colors " +
                        (category === option.value ? "text-[#855B2B]" : "text-[#462B16]/50 hover:text-[#1A1A1A]")}
                    >
                      <span className={"h-[5px] w-[5px] rounded-full transition-colors " +
                        (category === option.value ? "bg-[#CAA544]" : "bg-transparent group-hover:bg-[#CAA544]/40")} />
                      {option.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-9 xl:gap-y-20">
                  {visible.map((item, index) => {
                    // Made-to-order products have no published stock quantity or
                    // fixed price. Never imply a verified inventory or price.
                    const details = [
                      ["Object", item.name],
                      ["Quantity", "Made to order"],
                      ["Condition", "New"],
                      ["Price", "On request"],
                    ] as const;
                    const archiveNumber = String(products.findIndex((entry) => entry.name === item.name) + 1).padStart(3, "0");

                    return (
                      <motion.button
                        type="button"
                        layout
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "0px 0px -60px 0px" }}
                        transition={{ duration: 0.6, delay: Math.min(index % 3, 2) * 0.09 }}
                        key={item.name}
                        onClick={() => setSelected(item)}
                        aria-label={`View details for ${item.name}`}
                        className="group block min-w-0 text-left"
                      >
                        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFE8D9]">
                          <img
                            loading="lazy"
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-contain transition-transform duration-[1000ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.035]"
                          />
                        </div>

                        <h2 className="mt-4 pb-3 font-display text-[clamp(23px,2.05vw,33px)] font-medium leading-[1.15] tracking-[-.045em] text-[#462B16]">
                          Archive #{archiveNumber}
                        </h2>

                        <dl className="border-t border-[#462B16]/70 text-[#462B16]">
                          {details.map(([label, value]) => (
                            <div
                              key={label}
                              className="grid grid-cols-[minmax(90px,30%)_minmax(0,1fr)] gap-3 border-b border-[#462B16]/65 py-[9px] text-[clamp(13px,1.25vw,17px)] leading-[1.35]"
                            >
                              <dt className="font-medium">{label}</dt>
                              <dd className="min-w-0 break-words font-medium">{value}</dd>
                            </div>
                          ))}
                        </dl>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </motion.section>
          ) : (
            <motion.section
              key="services"
              role="tabpanel"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="px-6 pb-28 pt-14 md:px-12 lg:px-20 lg:pt-20"
            >
              <div className="mx-auto max-w-[1680px]">
                <p className="text-[10px] uppercase tracking-[.22em] text-[#855B2B]">01 / Turnkey interiors</p>
                <div className="mt-7 grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
                  <div>
                    <h2 className="font-display text-[clamp(56px,7vw,112px)] leading-[1.06] tracking-[-.06em]">
                      One continuous <span className="font-accent italic text-[#855B2B]">process.</span>
                    </h2>
                    <p className="mt-8 max-w-xl text-[16px] leading-[1.85] text-[#462B16]/70">
                      From the first conversation to the final styled detail, Mercure Homes brings design, execution and installation together in one considered journey.
                    </p>
                    <button
                      type="button"
                      onClick={() => enquire("Turnkey interiors consultation")}
                      className="mt-9 inline-flex items-center gap-8 border-b border-[#CAA544] pb-3 text-[11px] uppercase tracking-[.17em]"
                    >
                      Begin a conversation <span className="text-[#855B2B]">↗</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-4 sm:gap-6">
                    <img src="/lovable/assets/project-shriyaamvita.jpg" alt="Mercure Homes turnkey living space" className="aspect-[3/4] h-full w-full object-cover" />
                    <img src="/lovable/assets/detail-marble.jpg" alt="Natural stone material detail" className="mt-12 aspect-[3/4] w-full object-cover" />
                  </div>
                </div>
                <div className="mt-24 grid gap-5 border-t border-[#462B16]/20 pt-10 md:grid-cols-3">
                  {swatches.map((material, i) => (
                    <div key={material.name} className="group flex items-center gap-5 border-b border-[#462B16]/15 pb-5 md:border-b-0">
                      <img src={material.image} alt="" className="h-[76px] w-[76px] object-cover" />
                      <div>
                        <p className="text-[10px] tracking-[.17em] text-[#855B2B]">{String(i + 1).padStart(2, "0")}</p>
                        <p className="mt-2 font-display text-xl">{material.name}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[120] flex justify-end bg-[#1A1A1A]/65 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(e) => { if (e.target === e.currentTarget) setSelected(null); }}
          >
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label={selected.name}
              data-lenis-prevent
              data-lenis-prevent-wheel
              data-lenis-prevent-touch
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="h-[100dvh] min-h-0 w-full max-w-[710px] overflow-y-auto overscroll-contain bg-[#FFF9F1] p-6 pb-20 text-[#1A1A1A] [-webkit-overflow-scrolling:touch] [touch-action:pan-y] sm:p-12 sm:pb-20"
            >
              <div className="flex justify-between gap-5">
                <p className="text-[10px] uppercase tracking-[.18em] text-[#855B2B]">Collection / {selected.kind}</p>
                <button type="button" onClick={() => setSelected(null)} aria-label="Close product details" className="text-2xl">×</button>
              </div>
              <h2 className="mt-8 font-display text-[clamp(37px,5vw,67px)] leading-[1.08] tracking-[-.055em]">{selected.name}</h2>
              <div className="mt-8 aspect-[4/5] max-h-[450px] overflow-hidden bg-[#EFE8D9]">
                <img src={selected.image} alt={selected.name} className="h-full w-full object-contain p-2 sm:p-3" />
              </div>
              <p className="mt-10 text-[15px] leading-[1.85] text-[#462B16]/75">{selected.description}</p>
              <p className="mt-6 text-xs leading-7 text-[#462B16]/55">
                Collection imagery is indicative; final materials, finishes and specifications are confirmed for each made-to-order piece.
              </p>
              <button
                type="button"
                onClick={() => enquire(selected.name)}
                className="mt-10 bg-[#1A1A1A] px-7 py-5 text-[11px] uppercase tracking-[.18em] text-[#FFF9F1]"
              >
                Enquire about this piece ↗
              </button>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </InnerLayout>
  );
}
