import { ArrowDown, ArrowUp, ArrowUpRight, Check, ChevronDown, GraduationCap, MapPin, MessageCircle, Phone, ShieldCheck, Snowflake } from "lucide-react";
import { AchievementNumber, Header, LocationMap, Reveal } from "@/components/interactive";
import { clientTodos, MAP_URL, organizationSchema, site, WHATSAPP_URL } from "@/data/site";

type Placeholder = { readonly label: string; readonly detail: string };
function DemoLink({ light = false, short = false }: { light?: boolean; short?: boolean }) {
  return <a className={`button ${light ? "button-white" : "button-red"}`} href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">{short ? site.actions.shortDemo : site.actions.demo}<ArrowUpRight size={19} aria-hidden="true" /></a>;
}
function Eyebrow({ children }: { children: React.ReactNode }) { return <p className="eyebrow">{children}</p>; }
function PhotoBlock({ item, className = "" }: { item: Placeholder; className?: string }) {
  return <div className={`photo-block ${className}`} role="img" aria-label={`${item.label}. ${item.detail}`}><span className="photo-corners" aria-hidden="true" /><div><span className="photo-icon" aria-hidden="true">+</span><p>{item.label}</p><span className="photo-todo">{item.detail}</span></div></div>;
}
function PendingItem({ item }: { item: Placeholder }) { return <div className="pending-item"><h4>{item.label}</h4><p>{item.detail}</p></div>; }

export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c") }} />
    <a className="skip-link" href="#main">{site.actions.skip}</a>
    <div id="top" className="location-bar"><div className="container"><span><MapPin size={12} aria-hidden="true" />{site.location}</span><span>{site.hero.note}</span></div></div>
    <Header />
    <main id="main">
      <section className="hero container" aria-labelledby="hero-title">
        <div className="hero-copy">
          <Eyebrow>{site.hero.eyebrow}</Eyebrow>
          <h1 id="hero-title">{site.hero.title}{" "}<br /><em>{site.hero.emphasis}</em></h1>
          <p className="hero-description">{site.hero.description}</p>
          <div className="hero-actions"><DemoLink /><a className="call-link" href={`tel:+91${site.phones[0]}`}><Phone size={17} aria-hidden="true" />{site.actions.call}</a></div>
          <div className="hero-proof"><span className="rating-figure">{site.rating.value}<span aria-hidden="true">★</span></span><span><strong>{site.rating.reviews} {site.rating.label}</strong><span>{site.name} · {site.location}</span></span></div>
        </div>
        <div className="hero-visual">
          <div className="achievement-panel"><span className="small-label">{site.hero.achievement.label}</span><div className="achievement-number"><span>{site.hero.achievement.value}<span className="achievement-suffix">{site.hero.achievement.suffix}</span></span></div><p>{site.hero.achievement.description}</p><span className="achievement-source">{site.hero.achievement.source}</span><span className="panel-index" aria-hidden="true">{site.ui.panelIndex}</span></div>
          <PhotoBlock item={clientTodos.photos.hero} className="hero-photo" />
          <div className="hero-caption"><span>{site.hero.caption}</span><ArrowDown size={17} aria-hidden="true" /></div>
        </div>
      </section>

      <section className="trust-strip" aria-label={site.ui.trust}><div className="container trust-grid">
        <div><span className="trust-label">{site.trust.rating}</span><p>{site.rating.value}★ <span>/ {site.rating.reviews} {site.rating.label}</span></p></div>
        <div><span className="trust-label">{site.trust.boards}</span><p>{site.boards.join(" · ")}</p></div>
        <div><span className="trust-label">{site.trust.exams}</span><p>{site.trust.examsValue}</p></div>
      </div></section>

      <section id="programs" className="section programs container" aria-labelledby="programs-title">
        <Reveal className="section-heading"><div><Eyebrow>{site.programs.eyebrow}</Eyebrow><h2 id="programs-title">{site.programs.title}</h2></div><p>{site.programs.description}</p></Reveal>
        <div className="program-grid">{site.programs.items.map((program) => <Reveal key={program.number} className={`program-card ${program.className}`}>
          <div className="program-top"><span className="program-number">{program.number}</span><a className="circle-link" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label={`${site.programs.inquire}: ${program.title}`}><ArrowUpRight size={23} aria-hidden="true" /></a></div>
          <p className="program-subtitle">{program.subtitle}</p><h3>{program.title}</h3><p className="program-description">{program.description}</p><div className="tags">{program.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        </Reveal>)}</div>
        <details className="admission-details"><summary><span>{site.programs.detailsTitle}</span><ChevronDown size={19} aria-hidden="true" /></summary><div className="admission-body"><p>{site.programs.detailsIntro}</p><div className="pending-grid">{[clientTodos.batchTimings, clientTodos.fees, clientTodos.commerce, clientTodos.entranceDelivery].map(item => <PendingItem key={item.label} item={item} />)}{clientTodos.meritConcession.enabled && <PendingItem item={clientTodos.meritConcession} />}</div><a className="text-link" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">{site.actions.shortDemo}<ArrowUpRight size={17} aria-hidden="true" /></a></div></details>
      </section>

      <section id="approach" className="approach section" aria-labelledby="approach-title"><div className="container">
        <Reveal className="approach-intro"><div><Eyebrow>{site.approach.eyebrow}</Eyebrow><h2 id="approach-title">{site.approach.title}</h2></div><div className="approach-aside"><p>{site.approach.description}</p><span><GraduationCap size={21} strokeWidth={1.5} aria-hidden="true" />{site.approach.teacherLabel}</span></div></Reveal>
        <div className="process-grid">{site.approach.steps.map(step => <Reveal key={step.number} className="process-step"><div className="process-line"><span>{step.number}</span><ArrowUpRight size={20} aria-hidden="true" /></div><p className="small-label">{step.cadence}</p><h3>{step.title}<span>.</span></h3><p>{step.description}</p></Reveal>)}</div>
        <div className="approach-bottom"><Check size={17} aria-hidden="true" /><span>{site.approach.closing}</span></div>
      </div></section>

      <section id="results" className="section results container" aria-labelledby="results-title">
        <Reveal className="section-heading"><div><Eyebrow>{site.results.eyebrow}</Eyebrow><h2 id="results-title">{site.results.title}</h2></div><p>{site.results.description}</p></Reveal>
        <div className="results-layout"><div className="results-edition"><span className="edition-year">{site.results.year}</span><h3>{site.results.label}</h3><p>{clientTodos.toppers2025.detail}</p></div><div className="topper-grid">{clientTodos.toppers2025.boards.map(board => <div className="topper-card" key={board}><span className="tag">{board}</span><div className="pending-score" role="img" aria-label={site.ui.scorePending}>—<span>%</span></div><p>{site.ui.namePending}</p><span className="todo-chip">{site.ui.pending}</span></div>)}</div></div>
        <div className="archive-band"><div><span className="archive-mark"><AchievementNumber /></span><div><h3>{site.results.archive}</h3><p>{site.results.archiveDescription}</p></div></div><span className="archive-range">{site.results.archiveRange}</span></div>
        <p className="archive-todo">{clientTodos.photos.toppers.detail}</p>
      </section>

      <section id="faculty" className="faculty section" aria-labelledby="faculty-title"><div className="container faculty-layout"><Reveal className="faculty-copy"><Eyebrow>{site.faculty.eyebrow}</Eyebrow><h2 id="faculty-title">{site.faculty.title}</h2><p>{site.faculty.description}</p><span className="faculty-rule" aria-hidden="true" /><div className="pending-profile"><span className="todo-chip">{site.ui.pending}</span><h3>{site.faculty.label}</h3><p>{clientTodos.faculty.detail}</p></div></Reveal><div className="faculty-placeholder"><PhotoBlock item={{ label: site.ui.portrait, detail: clientTodos.faculty.detail }} /><div className="faculty-placeholder-caption"><span>{site.faculty.label}</span><span>{site.ui.pending}</span></div></div></div></section>

      <section id="campus" className="section campus container" aria-labelledby="campus-title"><Reveal className="section-heading"><div><Eyebrow>{site.campus.eyebrow}</Eyebrow><h2 id="campus-title">{site.campus.title}</h2></div><p>{site.campus.description}</p></Reveal>
        <div className="campus-layout"><div className="campus-photos"><PhotoBlock item={clientTodos.photos.classroom} className="classroom-photo" /><PhotoBlock item={clientTodos.photos.campus} className="campus-photo" /><span className="campus-caption">{site.campus.photoCaption}</span></div><div className="campus-features">{site.campus.features.map((feature, i) => <div className="campus-feature" key={feature.title}>{i === 0 ? <Snowflake size={26} strokeWidth={1.3} aria-hidden="true" /> : <ShieldCheck size={26} strokeWidth={1.3} aria-hidden="true" />}<h3>{feature.title}</h3><p>{feature.description}</p></div>)}<div className="campus-pending"><PendingItem item={clientTodos.classroomCount} /><PendingItem item={clientTodos.batchSize} /></div></div></div>
      </section>

      <section id="demo" className="demo-band" aria-labelledby="demo-title"><div className="container demo-layout"><Reveal><Eyebrow>{site.demo.eyebrow}</Eyebrow><h2 id="demo-title">{site.demo.title}</h2></Reveal><div className="demo-copy"><p>{site.demo.description}</p><DemoLink light /><a href={`tel:+91${site.phones[0]}`} className="demo-call"><Phone size={16} aria-hidden="true" />{site.actions.call} · {site.phones[0]}</a><span className="demo-note">{site.demo.note}</span></div></div></section>

      <section id="testimonials" className="section testimonials container" aria-labelledby="testimonials-title"><Reveal className="testimonials-heading"><Eyebrow>{site.testimonials.eyebrow}</Eyebrow><h2 id="testimonials-title">{site.testimonials.title}</h2><div className="community-rating"><span>{site.rating.value}★</span><div><strong>{site.rating.reviews} {site.rating.label}</strong><p>{site.testimonials.ratingCaption}</p></div></div></Reveal><div className="testimonials-pending"><span className="large-quote" aria-hidden="true">“</span><h3>{clientTodos.testimonials.label}</h3><p>{site.testimonials.description}</p><span className="todo-chip">{site.ui.pending}</span><p className="pending-explanation">{clientTodos.testimonials.detail}</p></div></section>

      <section id="faq" className="faq-section section" aria-labelledby="faq-title"><div className="container faq-layout"><Reveal><Eyebrow>{site.faq.eyebrow}</Eyebrow><h2 id="faq-title">{site.faq.title}</h2></Reveal><div className="faq-list">{site.faq.items.map((item, i) => <details key={item.question} className="faq-item" name="questions"><summary><span className="faq-number">{String(i + 1).padStart(2, "0")}</span><h3>{item.question}</h3><span className="faq-plus" aria-hidden="true">+</span></summary><p>{item.answer}</p></details>)}</div></div></section>

      <section id="contact" className="section contact container" aria-labelledby="contact-title"><Reveal className="contact-heading"><Eyebrow>{site.contact.eyebrow}</Eyebrow><h2 id="contact-title">{site.contact.title}</h2></Reveal><div className="contact-layout"><div className="contact-info"><div><h3>{site.contact.addressLabel}</h3><address>{site.address}</address><a className="text-link" href={MAP_URL} target="_blank" rel="noopener noreferrer">{site.actions.directions}<ArrowUpRight size={17} aria-hidden="true" /></a></div><div><h3>{site.contact.phoneLabel}</h3>{site.phones.map(phone => <a key={phone} href={`tel:+91${phone}`} className="contact-phone">{phone}<ArrowUpRight size={17} aria-hidden="true" /></a>)}</div><div><h3>{site.contact.emailLabel}</h3><a className="contact-email" href={`mailto:${site.email}`}>{site.email}</a></div></div><LocationMap /></div></section>
    </main>
    <footer className="footer"><div className="container"><div className="footer-main"><div className="footer-brand"><a className="brand" href="#top"><span className="brand-mark" aria-hidden="true">ut<span>.</span></span><span className="brand-copy"><strong>{site.name}</strong><span>{site.tagline}</span></span></a><p>{site.footer.description}</p><span>{site.footer.location}</span></div><div className="footer-links"><h2>{site.footer.programsTitle}</h2>{site.programs.items.map(program => <a key={program.title} href="#programs">{"footerTitle" in program ? program.footerTitle : program.title}</a>)}</div><div className="footer-links"><h2>{site.footer.contactTitle}</h2><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">{site.actions.shortDemo}<ArrowUpRight size={15} aria-hidden="true" /></a><a href={`tel:+91${site.phones[0]}`}>{site.phones[0]}</a><a href={`mailto:${site.email}`}>{site.email}</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {site.footer.rights}</span><a href="#top">{site.footer.backTop}<ArrowUp size={15} aria-hidden="true" /></a></div></div></footer>
    <a className="floating-whatsapp" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label={site.actions.whatsapp}><MessageCircle size={22} aria-hidden="true" /><span>{site.actions.shortDemo}</span></a>
  </>;
}
