"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { animate, LazyMotion, domAnimation, m, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MapPin, Menu, MessageCircle, X } from "lucide-react";
import { MAP_EMBED_URL, site, WHATSAPP_URL } from "@/data/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) { setOpen(false); toggle.current?.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return <header className="site-header">
    <div className="container header-inner">
      <a href="/" className="brand">
        <span className="brand-mark" aria-hidden="true">ut<span>.</span></span>
        <span className="brand-copy"><strong>{site.name}</strong><span>{site.tagline}</span></span>
      </a>
      <nav aria-label={site.ui.mainNav} className="desktop-nav">{site.navigation.map(item => <a key={item.href} href={item.href} aria-current={pathname.replace(/\/$/, "") === item.href.replace(/\/$/, "") ? "page" : undefined}>{item.label}</a>)}</nav>
      <a className="button button-navy header-cta" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label={site.actions.whatsapp}>{site.actions.shortDemo}<MessageCircle size={17} aria-hidden="true" /></a>
      <button ref={toggle} className="menu-toggle" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? site.actions.closeMenu : site.actions.menu} onClick={() => setOpen(!open)}>{open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}</button>
    </div>
    <nav id="mobile-navigation" aria-label={site.ui.mobileNav} className="mobile-nav" hidden={!open}>
      {site.navigation.map(item => <a key={item.href} href={item.href} aria-current={pathname.replace(/\/$/, "") === item.href.replace(/\/$/, "") ? "page" : undefined} onClick={() => setOpen(false)}>{item.label}<ArrowUpRight size={17} aria-hidden="true" /></a>)}
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>{site.actions.demo}<MessageCircle size={17} aria-hidden="true" /></a>
    </nav>
  </header>;
}

export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -35px 0px" });
  const reduced = useReducedMotion();
  return <LazyMotion features={domAnimation}><m.div ref={ref} className={className} data-revealed={inView || reduced ? "true" : "false"} initial={false} animate={{ y: inView || reduced ? 0 : 18 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>{children}</m.div></LazyMotion>;
}

export function AchievementNumber() {
  const ref = useRef<HTMLSpanElement>(null);
  const entered = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!entered || reduced || !ref.current) return;
    const control = animate(80, site.hero.achievement.value, { duration: 0.8, ease: "easeOut", onUpdate: value => { if (ref.current) ref.current.textContent = Math.round(value).toString(); } });
    return () => control.stop();
  }, [entered, reduced]);
  return <span role="img" aria-label={`${site.hero.achievement.value}${site.hero.achievement.suffix}`}><span ref={ref} className="achievement-digits" aria-hidden="true">{site.hero.achievement.value}</span><span className="achievement-suffix" aria-hidden="true">{site.hero.achievement.suffix}</span></span>;
}

export function LocationMap() {
  const [loaded, setLoaded] = useState(false);
  return <div className="map-panel">
    {loaded ? <iframe src={MAP_EMBED_URL} title={site.contact.mapTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /> : <div className="map-cover">
      <div className="map-coordinate" aria-hidden="true"><MapPin size={28} strokeWidth={1.4} /></div>
      <p className="map-place">{site.contact.mapPlace}</p><p>{site.contact.mapArea}</p>
      <button className="button button-navy" onClick={() => setLoaded(true)}>{site.contact.mapLoad}<ArrowUpRight size={17} aria-hidden="true" /></button>
      <span className="map-note">{site.contact.mapNote}</span>
    </div>}
  </div>;
}
