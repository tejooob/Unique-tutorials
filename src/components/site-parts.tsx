import { ArrowUp, ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { Header, LocationMap, Reveal } from "@/components/interactive";
import { batchSchedule, learning, MAP_URL, organizationSchema, site, WHATSAPP_URL } from "@/data/site";

export type Placeholder = { readonly label: string; readonly detail: string };

export function DemoLink({ light = false, short = false }: { light?: boolean; short?: boolean }) {
  return <a className={`button ${light ? "button-white" : "button-red"}`} href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">{short ? site.actions.shortDemo : site.actions.demo}<ArrowUpRight size={19} aria-hidden="true" /></a>;
}
export function Eyebrow({ children }: { children: React.ReactNode }) { return <p className="eyebrow">{children}</p>; }
export function PhotoBlock({ item, className = "" }: { item: Placeholder; className?: string }) {
  return <div className={`photo-block ${className}`} role="img" aria-label={`${item.label}. ${item.detail}`}><div><p>{item.label}</p><span className="photo-todo">{item.detail}</span></div></div>;
}
export function PendingItem({ item }: { item: Placeholder }) { return <div className="pending-item"><h3>{item.label}</h3><p>{item.detail}</p></div>; }
export function BatchTimings() {
  return <div className="batch-timings"><h3>{batchSchedule.label}</h3><dl>{[batchSchedule.school, batchSchedule.science].map(batch => <div key={batch.label}><dt>{batch.label}</dt><dd>{batch.hours}</dd></div>)}</dl></div>;
}
export function PageLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} className="text-link route-link">{children}<ArrowUpRight size={17} aria-hidden="true" /></a>;
}
export function LearningStats() {
  return <div className="learning-stats">{learning.stats.map(stat => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span><p>{stat.detail}</p></div>)}</div>;
}
export function DemoBand() {
  return <section className="demo-band" aria-labelledby="demo-title"><div className="container demo-layout"><Reveal><Eyebrow>{site.demo.eyebrow}</Eyebrow><h2 id="demo-title">{site.demo.title}</h2></Reveal><div className="demo-copy"><p>{site.demo.description}</p><DemoLink light /><a href={`tel:+91${site.phones[0]}`} className="demo-call"><Phone size={16} aria-hidden="true" />{site.actions.call} · {site.phones[0]}</a></div></div></section>;
}
export function ContactDetails() {
  return <div className="contact-layout"><div className="contact-info"><div><h2>{site.contact.addressLabel}</h2><address>{site.address}</address><a className="text-link" href={MAP_URL} target="_blank" rel="noopener noreferrer">{site.actions.directions}<ArrowUpRight size={17} aria-hidden="true" /></a></div><div><h2>{site.contact.phoneLabel}</h2>{site.phones.map(phone => <a key={phone} href={`tel:+91${phone}`} className="contact-phone">{phone}<ArrowUpRight size={17} aria-hidden="true" /></a>)}</div><div><h2>{site.contact.emailLabel}</h2><a className="contact-email" href={`mailto:${site.email}`}>{site.email}</a></div></div><LocationMap /></div>;
}
export function SiteFrame({ children }: { children: React.ReactNode }) {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c") }} />
    <a className="skip-link" href="#main">{site.actions.skip}</a>
    <div id="top" className="location-bar"><div className="container"><span><MapPin size={12} aria-hidden="true" />{site.location}</span><span>{site.hero.note}</span></div></div>
    <Header />
    {children}
    <footer className="footer"><div className="container"><div className="footer-main"><div className="footer-brand"><a className="brand" href="/"><span className="brand-mark" aria-hidden="true">ut<span>.</span></span><span className="brand-copy"><strong>{site.name}</strong><span>{site.tagline}</span></span></a><p>{site.footer.description}</p><span>{site.footer.location}</span></div><nav className="footer-links" aria-label={site.footer.programsTitle}><h2>{site.footer.programsTitle}</h2>{site.navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav><div className="footer-links"><h2>{site.footer.contactTitle}</h2><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">{site.actions.shortDemo}<ArrowUpRight size={15} aria-hidden="true" /></a><a href={`tel:+91${site.phones[0]}`}>{site.phones[0]}</a><a href={`mailto:${site.email}`}>{site.email}</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {site.footer.rights}</span><a href="#top">{site.footer.backTop}<ArrowUp size={15} aria-hidden="true" /></a></div></div></footer>
    <a className="floating-whatsapp" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label={site.actions.whatsapp}><MessageCircle size={22} aria-hidden="true" /><span>{site.actions.shortDemo}</span></a>
  </>;
}
