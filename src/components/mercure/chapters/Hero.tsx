import { SITE_IMAGES } from "../siteImages";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
const hero = SITE_IMAGES.homeHero;
import { RevealLines } from "../Reveal";
import { EASE, useSite } from "../motion";

/**
 * 01 — The Grand Entrance. Sticky film frame; the Brand Statement rises over
 * it. A gold blueprint layer is revealed around the cursor.
 */
export function Hero() {
  const { introDone, scrollTo } = useSite();
  const wrap = useRef<HTMLElement>(null);
  const film = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLDivElement>(null);
  const blue = useRef<HTMLDivElement>(null);
  const [walkthroughOpen, setWalkthroughOpen] = useState(false);
  const [heroVideoReady, setHeroVideoReady] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const walkthroughVideoRef = useRef<HTMLVideoElement>(null);

  // Keep the entrance stable while scrolling: the previous 200vh sticky
  // hero and negative-overlap Statement could reveal an empty/dark viewport.
  // Avoid opacity and position writes on each Lenis scroll tick.

  // A click opens the walkthrough with sound; escape/close pauses it and restores focus.
  useEffect(() => {
    if (!walkthroughOpen) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setWalkthroughOpen(false);
      if (event.key === "Tab") {
        const dialog = document.getElementById("mercure-walkthrough-dialog");
        if (!dialog) return;
        const elements = Array.from(dialog.querySelectorAll<HTMLElement>('button:not([disabled]), video[controls]')).filter(el => el.getClientRects().length);
        if (!elements.length) return;
        const first = elements[0];
        const last = elements[elements.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    // Playback with audio follows the explicit button click; browser restrictions may require Play.
    const video = walkthroughVideoRef.current;
    if (video) {
      video.muted = false;
      void video.play().catch(() => { /* native video controls allow manual playback */ });
    }
    return () => {
      video?.pause();
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [walkthroughOpen]);

  // cursor blueprint mask, trailing
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let tx = window.innerWidth * 0.7,
      ty = window.innerHeight * 0.4,
      x = tx,
      y = ty,
      raf = 0;
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const loop = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      blue.current?.style.setProperty("--mx", `${x}px`);
      blue.current?.style.setProperty("--my", `${y + window.scrollY * 0}px`);
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="top" ref={wrap} data-chapter data-theme="dark" className="relative min-h-[100svh] bg-obsidian">
      <div className="relative h-[100svh] overflow-hidden">
        <div ref={film} className="absolute inset-0 will-change-transform">
          {/* Keep the fallback picture visible until the 4-second seek has completed.
              Autoplay before seeking was briefly exposing the logo at the beginning. */}
          <img
            src={hero}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <video
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            tabIndex={-1}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${heroVideoReady ? "opacity-100" : "opacity-0"}`}
            onLoadedMetadata={(event) => {
              const video = event.currentTarget;
              // Start playback immediately after requesting the seek.
              // Waiting solely for seeked prevented playback on some browsers.
              video.currentTime = video.duration > 4 ? 4 : 0;
              void video.play().catch(() => {});
            }}
            onCanPlay={(event) => {
              const video = event.currentTarget;
              if (video.paused && video.currentTime >= 3.95) {
                void video.play().catch(() => {});
              }
            }}
            onSeeked={(event) => {
              const video = event.currentTarget;
              if (video.currentTime >= 3.95 && video.paused) {
                void video.play().catch(() => {});
              }
            }}
            onPlaying={(event) => {
              if (event.currentTarget.currentTime >= 3.95) setHeroVideoReady(true);
            }}
            onTimeUpdate={(event) => {
              if (event.currentTarget.currentTime >= 3.95) setHeroVideoReady(true);
            }}
            onEnded={(event) => {
              const video = event.currentTarget;
              setHeroVideoReady(false);
              video.currentTime = video.duration > 4 ? 4 : 0;
              void video.play().catch(() => {});
            }}
          >
            <source src={SITE_IMAGES.walkthrough} type="video/mp4" />
          </video>
        </div>
        <div className="absolute inset-0 bg-obsidian/40" />
        <div className="absolute inset-0" style={{ background: "var(--vignette)" }} />
        <div className="grain absolute inset-0 overflow-hidden" />

        {/* gold blueprint, revealed by the cursor */}
        <div
          ref={blue}
          className="pointer-events-none absolute inset-0 text-ochre"
          style={{
            WebkitMaskImage: "radial-gradient(circle 240px at var(--mx, 70%) var(--my, 40%), #000 0%, transparent 100%)",
            maskImage: "radial-gradient(circle 240px at var(--mx, 70%) var(--my, 40%), #000 0%, transparent 100%)",
          }}
          aria-hidden
        >
          <Blueprint />
        </div>

        <div ref={shade} className="pointer-events-none absolute inset-0 bg-obsidian opacity-0" />

        <div ref={copy} className="relative flex h-full flex-col justify-end px-6 pb-[max(80px,12svh)] pt-24 md:px-12 lg:px-20 lg:pb-[14vh]">
          <motion.p
            className="type-eyebrow mb-3 sm:mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: introDone ? 1 : 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Interior design and custom furniture · Bangalore
          </motion.p>
          <div className="text-ivory [overflow-wrap:normal]" aria-hidden="true">
            <RevealLines play={introDone} lines={["Crafting your story,"]} lineClassName="type-display !leading-[1.04]" />
            <RevealLines play={introDone} delay={0.12} lines={["one statement at a time."]} lineClassName="type-display !leading-[1.04] text-ivory" />
          </div>
          <h1 className="sr-only">Luxury interior design and custom furniture in Bangalore</h1>
          <motion.div
            className="mt-5 flex flex-col items-start gap-6 sm:mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={introDone ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: EASE.settle, delay: 0.6 }}
          >
            <p className="type-body w-full max-w-[1080px] text-ivory/80">
              An interior atelier specialising in personalised furniture and decorative lighting,
              <br className="hidden lg:block" /> made in-house and backed by the SDP Group&apos;s fifty-plus years in stone and precision manufacturing.
            </p>
            <div className="flex flex-wrap gap-2.5 sm:gap-4">
              <button
                onClick={() => setWalkthroughOpen(true)}
                aria-haspopup="dialog"
                className="inline-flex items-center gap-3 border border-ivory/40 px-4 py-3 type-small sm:px-7 sm:py-4 uppercase tracking-[0.16em] text-ivory transition-colors duration-300 hover:border-ochre hover:text-ochre"
              >
                Watch the walkthrough
              </button>
            </div>
          </motion.div>
        </div>

        <motion.button
          onClick={() => scrollTo("#statement")}
          className="absolute bottom-4 left-1/2 hidden md:flex -translate-x-1/2 flex-col items-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: introDone ? 1 : 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          aria-label="Scroll to begin"
        >
          <span className="type-eyebrow text-[0.58rem] text-ivory/70">Scroll</span>
          <span className="block h-10 w-px animate-[scroll-cue_2.4s_var(--ease-atelier)_infinite] bg-ochre" />
        </motion.button>
      </div>
      {walkthroughOpen && typeof document !== "undefined" && createPortal(
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-obsidian/95 p-3 backdrop-blur-md sm:p-8"
          role="presentation"
          onMouseDown={(event) => { if (event.target === event.currentTarget) setWalkthroughOpen(false); }}
        >
          <div
            id="mercure-walkthrough-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Mercure Homes Experience Centre walkthrough video"
            className="relative w-full max-w-[min(92vw,1400px)]"
          >
            <div className="absolute -top-12 right-0 z-20 flex items-center justify-end gap-4">
              
              <button
                ref={closeRef}
                type="button"
                onClick={() => setWalkthroughOpen(false)}
                aria-label="Close walkthrough video"
                className="flex h-11 w-11 items-center justify-center border border-ivory/40 text-ivory transition-colors hover:border-ochre hover:text-ochre focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ochre"
              >
                <span aria-hidden="true" className="text-2xl leading-none">×</span>
              </button>
            </div>
            <video
              ref={walkthroughVideoRef}
              className="max-h-[85svh] w-full bg-transparent object-contain"
              controls
              playsInline
              preload="metadata"
              src={SITE_IMAGES.walkthrough}
              aria-label="Mercure Homes Experience Centre walkthrough"
            >
              Your browser does not support HTML5 video.
            </video>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}

/** Line drawings: floor plan, chair elevation, lamp section. */
function Blueprint() {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth={1}>
      <g opacity={0.9}>
        {/* grid */}
        {Array.from({ length: 33 }, (_, i) => (
          <line key={`v${i}`} x1={i * 50} y1={0} x2={i * 50} y2={900} strokeWidth={0.3} opacity={0.35} />
        ))}
        {Array.from({ length: 19 }, (_, i) => (
          <line key={`h${i}`} x1={0} y1={i * 50} x2={1600} y2={i * 50} strokeWidth={0.3} opacity={0.35} />
        ))}
        {/* floor plan */}
        <g transform="translate(860 90)">
          <rect x={0} y={0} width={560} height={360} strokeWidth={2} />
          <path d="M0 180 H220 V360 M220 180 V0 M360 0 V140 H560 M360 140 V240 H560" strokeWidth={1.4} />
          <path d="M220 250 A70 70 0 0 1 290 320 M360 200 A40 40 0 0 0 400 160" strokeDasharray="4 4" />
          <rect x={30} y={30} width={150} height={90} />
          <circle cx={105} cy={75} r={22} />
          <rect x={400} y={270} width={120} height={60} />
          <path d="M-30 0 H-10 M-30 360 H-10 M-20 0 V360" strokeWidth={0.6} />
          <text x={-60} y={185} fontSize={11} fill="currentColor" stroke="none" transform="rotate(-90 -60 185)" fontFamily="var(--font-display)" letterSpacing="2">
            12 400
          </text>
          <text x={240} y={110} fontSize={11} fill="currentColor" stroke="none" fontFamily="var(--font-display)" letterSpacing="3">
            LIVING
          </text>
          <text x={400} y={70} fontSize={11} fill="currentColor" stroke="none" fontFamily="var(--font-display)" letterSpacing="3">
            COURTYARD
          </text>
        </g>
        {/* chair elevation */}
        <g transform="translate(180 520)" strokeWidth={1.4}>
          <path d="M20 40 C20 10 60 0 110 0 C160 0 200 10 200 40 L210 150 L10 150 Z" />
          <path d="M0 150 H220 V200 H0 Z M30 200 L20 260 M190 200 L200 260" />
          <path d="M-20 270 H240" strokeWidth={0.6} strokeDasharray="6 4" />
          <text x={60} y={300} fontSize={11} fill="currentColor" stroke="none" fontFamily="var(--font-display)" letterSpacing="3">
            SCULPT · ELEV.
          </text>
        </g>
        {/* lamp section */}
        <g transform="translate(560 120)" strokeWidth={1.4}>
          <line x1={80} y1={0} x2={80} y2={140} />
          <path d="M20 200 Q80 120 140 200 Z" />
          <ellipse cx={80} cy={200} rx={60} ry={10} />
          <circle cx={80} cy={185} r={8} strokeDasharray="2 3" />
          <path d="M80 210 L40 330 M80 210 L120 330" strokeWidth={0.6} strokeDasharray="3 5" />
          <text x={30} y={360} fontSize={11} fill="currentColor" stroke="none" fontFamily="var(--font-display)" letterSpacing="3">
            MIRAÉ · SECTION
          </text>
        </g>
        <circle cx={1200} cy={640} r={120} strokeWidth={0.8} />
        <circle cx={1200} cy={640} r={6} />
        <path d="M1080 640 H1320 M1200 520 V760" strokeWidth={0.5} />
      </g>
    </svg>
  );
}
