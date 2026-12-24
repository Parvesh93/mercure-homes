import { CHAPTERS, CONTACT, PAGES } from "../data";
import { useSite } from "../motion";

/** Shared branded footer for the homepage and every interior page. */
export function BrandFooter() {
  const { scrollTo } = useSite();
  return (
      <footer data-footer data-theme="dark" data-header-theme="dark" className="relative overflow-hidden border-t border-ochre/25 bg-obsidian text-ivory">
        <div className="mx-auto grid gap-12 px-6 pb-10 pt-20 md:grid-cols-12 md:px-12 lg:px-20">
          <div className="md:col-span-4">
            <a href="/" aria-label="Mercure Homes — Home" className="inline-block"><img src="/brand/logos/mercure-full-white.svg" alt="Mercure Homes" className="h-auto w-[180px] max-w-full md:w-[220px]" /></a>
            <p className="mt-6 max-w-sm text-[13px] leading-[1.8] text-ivory/70">Mercure Homes is a luxury interior atelier in Bengaluru, India, specialising in custom furniture and decorative lighting, and part of the SDP Group.</p>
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
            <p className="mt-3 text-sm text-ivory/50">Open Monday to Saturday, 10 am–7 pm; Sundays by prior appointment only</p>
          </div>
          <div className="md:col-span-3">
            <p className="type-eyebrow mb-4 text-[0.62rem]">Talk to us</p>
            <ul className="space-y-2 text-sm text-ivory/70">
              <li><a className="link-underline hover:text-ivory" href={CONTACT.phoneHref}>{CONTACT.phone}</a></li>
              <li><a className="link-underline hover:text-ivory" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li><a className="link-underline hover:text-ivory" href={CONTACT.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
              <li><a className="link-underline hover:text-ivory" href="https://www.youtube.com/@MercureHomes" target="_blank" rel="noreferrer">YouTube</a></li>
              <li><a className="link-underline hover:text-ivory" href="https://share.google/vGOtdEqAQjiubA23Y" target="_blank" rel="noreferrer">Google reviews</a></li>
            </ul>
          </div>
        </div>
        <div className="mx-auto grid items-center gap-x-8 gap-y-4 px-6 pb-8 text-xs text-ivory/40 md:px-12 lg:grid-cols-[1fr_auto_1fr] lg:px-20">
          <p>© {2026} Mercure Homes · <a href="/privacy-policy" className="underline decoration-ochre/50 underline-offset-4">Privacy policy</a></p>
          <button onClick={() => scrollTo("#top", { duration: 2 })} className="link-underline w-fit uppercase tracking-[0.16em] hover:text-ivory lg:justify-self-center">
            Back to {CHAPTERS[0].name} ↑
          </button>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-ivory/50 lg:justify-self-end lg:text-right">
            <span>An SDP Group company</span>
            <a href="https://sdpmachines.com/" target="_blank" rel="noreferrer" className="hover:text-ivory">SDP Machines ↗</a>
            <a href="https://sdpstones.com/" target="_blank" rel="noreferrer" className="hover:text-ivory">SDP Stones ↗</a>
          </div>
        </div>
        <div aria-label="Mercure Homes" className="mercure-logo-marquee overflow-hidden border-t border-ochre/15 py-5 md:py-6">
          <div className="mercure-logo-marquee-track">
            {[0, 1].map((copy) => (
              <div key={copy} aria-hidden={copy === 1 ? "true" : undefined} className="mercure-logo-marquee-group">
                {Array.from({ length: 8 }, (_, index) => (
                  <img
                    key={index}
                    src="/brand/logos/mercure-full-white.svg"
                    alt=""
                    loading="lazy"
                    draggable={false}
                    className="mercure-logo-marquee-logo"
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </footer>
  );
}
