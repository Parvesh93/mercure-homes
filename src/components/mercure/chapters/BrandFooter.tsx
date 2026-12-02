import { CHAPTERS, CONTACT, PAGES } from "../data";
import { useSite } from "../motion";

/** Shared branded footer for the homepage and every interior page. */
export function BrandFooter() {
  const { scrollTo } = useSite();
  return (
      <footer data-footer className="relative overflow-hidden border-t border-ochre/25">
        <div className="mx-auto grid gap-12 px-6 pb-10 pt-20 md:grid-cols-12 md:px-12 lg:px-20">
          <div className="md:col-span-4">
            <a href="/" aria-label="Mercure Homes — Home" className="inline-block"><img src="/brand/logos/mercure-full-white.svg" alt="Mercure Homes" className="h-auto w-[180px] max-w-full md:w-[220px]" /></a>
            <p className="mt-6 max-w-xs font-accent text-xl italic text-ivory/70">Where craft becomes personal.</p>
          </div>
          <div className="md:col-span-2">
            <p className="type-eyebrow mb-4 text-[0.62rem]">Explore</p>
            <ul className="space-y-2">
              {PAGES.map((p) => (
                <li key={p.label}>
                  <button onClick={() => scrollTo(p.href)} className="link-underline text-sm text-ivory/70 hover:text-ivory">
                    {p.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <p className="type-eyebrow mb-4 text-[0.62rem]">Experience Centre</p>
            <p className="text-sm leading-relaxed text-ivory/70">{CONTACT.address}</p>
            <p className="mt-3 text-sm text-ivory/50">By appointment · Mon–Sat, 10am–7pm</p>
          </div>
          <div className="md:col-span-3">
            <p className="type-eyebrow mb-4 text-[0.62rem]">Talk to us</p>
            <ul className="space-y-2 text-sm text-ivory/70">
              <li><a className="link-underline hover:text-ivory" href={CONTACT.phoneHref}>{CONTACT.phone}</a></li>
              <li><a className="link-underline hover:text-ivory" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li><a className="link-underline hover:text-ivory" href={CONTACT.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
            </ul>
          </div>
        </div>
        <div className="mx-auto flex flex-wrap items-center justify-between gap-4 px-6 pb-8 text-xs text-ivory/40 md:px-12 lg:px-20">
          <p>© {2026} Mercure Homes · An SDP Group company</p>
          <button onClick={() => scrollTo("#top", { duration: 2 })} className="link-underline uppercase tracking-[0.16em] hover:text-ivory">
            Back to {CHAPTERS[0].name} ↑
          </button>
        </div>
        <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden px-6 pb-8 pt-6 md:px-12 lg:px-20">
          <img
            data-mark
            src="/brand/logos/mercure-full-white.svg"
            alt=""
            className="mx-auto block h-auto w-full max-w-[1050px] opacity-[0.12] will-change-transform"
            draggable={false}
          />
        </div>
      </footer>
  );
}
