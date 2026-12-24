import { useEffect, useRef, useState, type FormEvent } from "react";
import { useSite } from "./motion";
import { CONTACT } from "./data";

const projectTypes = [
  "Complete home (Turnkey)",
  "Kitchen or wardrobes (Modular Solutions)",
  "Furniture (Sculpt or Terrain)",
  "Lighting (Miraé)",
  "Experience Centre visit",
  "Architect or designer partnership",
  "Something else",
];
const sources = ["Instagram", "Google search", "Architect or designer", "Friend or family", "Experience Centre", "Other"];

export function EnquiryModal() {
  const { enquiryOpen, setEnquiryOpen, enquirySubject, setEnquirySubject } = useSite();
  const [form, setForm] = useState({ name: "", phone: "", email: "", projectType: "", source: "", message: "", marketing: false });
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [website, setWebsite] = useState("");
  const inFlight = useRef(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enquiryOpen) return;
    setError("");
    setSent(false);
    setWebsite("");
    setForm(previous => ({
      ...previous,
      projectType: projectTypes.includes(enquirySubject) ? enquirySubject : "",
      message: enquirySubject && !projectTypes.includes(enquirySubject) ? "Enquiry regarding: " + enquirySubject : "",
    }));
  }, [enquiryOpen, enquirySubject]);

  useEffect(() => {
    if (!enquiryOpen) return;
    const previous = document.body.style.overflow;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus({ preventScroll: true });
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setEnquiryOpen(false);
    };
    window.addEventListener("keydown", escape);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", escape);
      previousFocus?.focus({ preventScroll: true });
    };
  }, [enquiryOpen, setEnquiryOpen]);

  useEffect(() => {
    if (sent && enquiryOpen) dialogRef.current?.scrollTo({ top: 0, behavior: "auto" });
  }, [sent, enquiryOpen]);

  if (!enquiryOpen) return null;
  const close = () => { setEnquiryOpen(false); setEnquirySubject(""); setError(""); };
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (inFlight.current) return;
    if (!form.name.trim()) { setError("Enter your full name."); return; }
    if (!/^\d{10}$/.test(form.phone.replace(/\D/g, "").slice(-10))) { setError("Enter a 10-digit mobile number."); return; }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) { setError("Enter an email address, like name@example.com."); return; }
    if (!form.projectType) { setError("Choose a project type."); return; }
    setError("");
    inFlight.current = true;
    setSending(true);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, website }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) {
        throw new Error(typeof result.error === "string" ? result.error : "Unable to submit. Please try again.");
      }
      setSent(true);
      setForm({ name: "", phone: "", email: "", projectType: "", source: "", message: "", marketing: false });
      setWebsite("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to submit. Please try again.");
    } finally {
      inFlight.current = false;
      setSending(false);
    }
  };
  const field = "mt-2 w-full rounded-none border border-walnut/20 bg-transparent p-3 text-[15px] normal-case tracking-normal outline-none focus:border-ochre";
  return (
    <div role="presentation" className="fixed inset-0 z-[110] flex items-center justify-center bg-obsidian/85 p-3 backdrop-blur-md sm:p-4" onMouseDown={e=>{ if(e.target===e.currentTarget) close(); }}>
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="enquiry-title" tabIndex={-1} data-lenis-prevent className="relative max-h-[92dvh] w-full max-w-[720px] overflow-y-auto overscroll-y-contain touch-pan-y bg-ivory p-6 text-obsidian outline-none [-webkit-overflow-scrolling:touch] sm:p-10">
        <button type="button" onClick={close} aria-label="Close enquiry form" className="absolute right-5 top-3 text-3xl text-walnut/70 hover:text-obsidian">×</button>
        <p className="type-eyebrow">Mercure Homes</p>
        <h2 id="enquiry-title" className="mt-3 font-display text-[clamp(28px,4vw,42px)] leading-tight">Begin your project</h2>
        <p className="mt-2 text-[14px] leading-relaxed text-walnut/70">Tell us a little about your home. We respond within 24 hours.</p>
        {sent ? (
          <div role="status" className="mt-6 border-l-2 border-ochre bg-alabaster/60 p-6">
            <h3 className="font-display text-2xl">Thank you for your enquiry.</h3>
            <p className="mt-3 text-sm leading-relaxed text-walnut/75">Your enquiry has been submitted to Mercure Homes. Our team will get in touch.</p>
            <button type="button" onClick={close} className="mt-6 bg-obsidian px-7 py-4 text-xs uppercase tracking-[.16em] text-ivory hover:bg-walnut">Close</button>
          </div>
        ) : <form onSubmit={submit} aria-busy={sending} className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="sr-only" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" value={website} onChange={e=>setWebsite(e.target.value)}/></label></div>
          <label className="text-xs uppercase tracking-[.12em]">Full name *<input className={field} required autoComplete="name" value={form.name} onChange={e=>setForm(v=>({...v,name:e.target.value}))}/></label>
          <label className="text-xs uppercase tracking-[.12em]">Phone *<input className={field} required type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={e=>setForm(v=>({...v,phone:e.target.value}))}/><span className="mt-1 block text-[11px] normal-case tracking-normal text-walnut/65">So we can call you back. We won't share it.</span></label>
          <label className="text-xs uppercase tracking-[.12em] sm:col-span-2">Email *<input className={field} required type="email" autoComplete="email" value={form.email} onChange={e=>setForm(v=>({...v,email:e.target.value}))}/></label>
          <label className="text-xs uppercase tracking-[.12em]">Project type *<select className={field} required value={form.projectType} onChange={e=>setForm(v=>({...v,projectType:e.target.value}))}><option value="">Choose a project type</option>{projectTypes.map(x=><option key={x} value={x}>{x}</option>)}</select></label>
          <label className="text-xs uppercase tracking-[.12em]">How did you hear about us?<select className={field} value={form.source} onChange={e=>setForm(v=>({...v,source:e.target.value}))}><option value="">Select (optional)</option>{sources.map(x=><option key={x} value={x}>{x}</option>)}</select></label>
          <label className="text-xs uppercase tracking-[.12em] sm:col-span-2">Message<textarea className={field+" min-h-24 resize-y"} placeholder="Where is the home, and what stage is it at?" value={form.message} onChange={e=>setForm(v=>({...v,message:e.target.value}))}/></label>
          <label className="flex items-start gap-3 text-[12px] leading-relaxed text-walnut/80 sm:col-span-2"><input type="checkbox" className="mt-1" checked={form.marketing} onChange={e=>setForm(v=>({...v,marketing:e.target.checked}))}/>Send me news about new collections and events. I can unsubscribe at any time.</label>
          {error && <p role="alert" className="text-[13px] text-red-700 sm:col-span-2">{error}</p>}
          <div className="sm:col-span-2">
            <button type="submit" disabled={sending} className="bg-obsidian px-7 py-4 text-xs uppercase tracking-[.16em] text-ivory transition-colors hover:bg-walnut disabled:cursor-wait disabled:opacity-70">{sending ? "Submitting…" : "Submit enquiry ↗"}</button>
            <p className="mt-3 text-[12px] leading-[1.7] text-walnut/70">Mercure Homes will use your name, phone number, email and project details to respond to this enquiry. To see, correct or delete them, withdraw consent or raise a complaint, email <a className="underline" href={"mailto:"+CONTACT.email}>{CONTACT.email}</a>. <a className="underline" href="/privacy-policy">Read our privacy policy.</a></p>
          </div>
        </form>}
      </div>
    </div>
  );
}
