import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, Phone } from "lucide-react";
import { AchievementNumber, Reveal } from "@/components/interactive";
import { AdmissionGuide } from "@/components/admission-guide";
import { BatchTimings, ContactDetails, DemoBand, DemoLink, Eyebrow, LearningStats, PageLink, PendingItem, PhotoBlock } from "@/components/site-parts";
import { clientTodos, courseEnquiryUrl, learning, pageContent, pages, PageSlug, site, WHATSAPP_URL } from "@/data/site";

export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(pages).map(slug => ({ slug })); }
function isPage(slug: string): slug is PageSlug { return Object.hasOwn(pages, slug); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!isPage(slug)) return {};
  const page = pages[slug];
  return { title: page.seoTitle, description: page.description, alternates: { canonical: `/${slug}/` }, openGraph: { title: page.seoTitle, description: page.description, url: `/${slug}/` }, twitter: { card: "summary", title: page.seoTitle, description: page.description } };
}

function AboutPage() {
  return <>
    <section className="container page-section"><LearningStats /><div className="editorial-split"><Reveal><h2>{learning.personal.title}</h2></Reveal><div className="prose"><p>{learning.personal.description}</p><p>{site.approach.teacherLabel}.</p></div></div></section>
    <section className="soft-section"><div className="container"><div className="section-heading"><div><Eyebrow>{site.approach.eyebrow}</Eyebrow><h2>{site.approach.title}</h2></div><p>{site.approach.description}</p></div><div className="process-grid">{site.approach.steps.map(step => <Reveal key={step.number} className="process-step"><div className="process-line"><span>{step.number}</span></div><p className="small-label">{step.cadence}</p><h3>{step.title}</h3><p>{step.description}</p></Reveal>)}</div></div></section>
    <section className="container page-section editorial-split"><Reveal><h2>{learning.calendarTitle}</h2><p className="section-lead">{learning.calendarIntro}</p></Reveal><div className="year-timeline">{learning.calendar.map(item => <div key={item.label}><span>{item.label}</span><h3>{item.title}</h3><p>{item.description}</p></div>)}</div></section>
    <section className="container page-section border-top editorial-split"><h2>{learning.attendance.title}</h2><div className="prose"><p>{learning.attendance.description}</p><p>{learning.attendance.note}</p></div></section>
    <section className="soft-section"><div className="container editorial-split"><div><Eyebrow>{pageContent.aboutFaculty}</Eyebrow><h2>{site.faculty.title}</h2><p className="section-lead">{site.faculty.description}</p></div><div className="faculty-placeholder"><PhotoBlock item={clientTodos.faculty} /></div></div></section>
    <section className="container page-section editorial-split"><h2>{learning.beyond.title}</h2><div className="prose"><p>{learning.beyond.description}</p><p>{learning.beyond.note}</p><PageLink href="/gallery/">{pageContent.homeLinks.gallery}</PageLink></div></section>
  </>;
}

function CoursesPage() {
  return <>
    <section className="container course-directory" aria-label={pageContent.courseIntro}>{site.programs.items.map(program => <Reveal key={program.className} className="course-row"><div className="course-heading"><span className="course-index">{program.number}</span><h2>{"footerTitle" in program ? program.footerTitle : program.title}</h2>{"timing" in program && <p className="program-timing">{program.timing}</p>}<div className="tags">{program.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div><div className="course-description"><h3>{program.subtitle}</h3><p>{program.description}</p><a className="text-link" href={courseEnquiryUrl("footerTitle" in program ? program.footerTitle : program.title)} target="_blank" rel="noopener noreferrer">{pageContent.courseDiscuss}<ArrowUpRight size={17} aria-hidden="true" /></a></div></Reveal>)}</section>
    <section className="soft-section"><div className="container editorial-split"><h2>{pageContent.courseSupportTitle}</h2><ul className="support-list">{pageContent.courseSupport.map(item => <li key={item}>{item}</li>)}</ul></div></section>
    <section className="container page-section editorial-split"><div><h2>{site.programs.detailsTitle}</h2><p className="section-lead">{pageContent.courseAvailability}</p><PageLink href="/admissions/">{pages.admissions.label}</PageLink></div><div className="details-stack"><BatchTimings />{[clientTodos.entranceTimings, clientTodos.fees, clientTodos.commerce].map(item => <PendingItem key={item.label} item={item} />)}{clientTodos.meritConcession.enabled && <PendingItem item={clientTodos.meritConcession} />}</div></section>
  </>;
}

function ResultsPage() {
  return <>
    <section className="container archive-feature"><div className="archive-feature-number"><AchievementNumber /><span>{site.hero.achievement.description}</span></div><div><Eyebrow>{site.results.archiveRange}</Eyebrow><h2>{site.results.archive}</h2><p>{site.results.archiveDescription}</p><div className="tags">{site.boards.map(board => <span key={board}>{board}</span>)}</div></div></section>
    <section className="soft-section"><div className="container"><div className="section-heading"><div><Eyebrow>{site.results.eyebrow}</Eyebrow><h2>{pageContent.resultsPendingTitle}</h2></div><p>{clientTodos.toppers2025.detail}</p></div><div className="results-board-list">{clientTodos.toppers2025.boards.map(board => <div key={board}><span>{board}</span><strong aria-label={site.ui.scorePending}>—<small>%</small></strong><div><p>{site.ui.namePending}</p><span className="todo-chip">{site.ui.pending}</span></div></div>)}</div></div></section>
    <section className="container page-section editorial-split"><div><h2>{pageContent.resultsArchiveTitle}</h2><p className="section-lead">{clientTodos.photos.toppers.detail}</p></div><PhotoBlock item={clientTodos.photos.toppers} className="archive-photo" /></section>
    <section className="container page-section border-top editorial-split"><h2>{pageContent.resultsRecognitionTitle}</h2><div className="prose"><p>{learning.beyond.description}</p><p>{learning.beyond.note}</p></div></section>
  </>;
}

function ReviewsPage() {
  return <section className="container page-section reviews-layout"><div className="review-score"><Eyebrow>{pageContent.reviewsLabel}</Eyebrow><span>{site.rating.value}<small>★</small></span><p>{pageContent.reviewsCount}</p><div>{site.testimonials.ratingCaption}<br />{site.location}</div></div><div className="review-content"><div className="review-pending"><span className="todo-chip">{site.ui.pending}</span><h2>{clientTodos.testimonials.label}</h2><p>{clientTodos.testimonials.detail}</p></div><div className="review-invitation"><h2>{pageContent.reviewsPromptTitle}</h2><p>{pageContent.reviewsPrompt}</p><PageLink href="/admissions/">{site.actions.demo}</PageLink></div></div></section>;
}

function GalleryPage() {
  const photos = [clientTodos.photos.classroom, clientTodos.photos.campus, clientTodos.photos.library, clientTodos.photos.toppers, clientTodos.photos.annualDay, clientTodos.photos.activities];
  return <><section className="container gallery-grid">{photos.map((photo, index) => <Reveal key={photo.label} className={`gallery-item gallery-item-${index}`}><PhotoBlock item={photo} /><div className="gallery-caption"><h2>{pageContent.galleryCategories[index]}</h2><span>{String(index + 1).padStart(2, "0")}</span></div></Reveal>)}</section><section className="soft-section"><div className="container editorial-split"><h2>{learning.library.title}</h2><p className="section-lead no-margin">{learning.library.description}</p></div><div className="container"><LearningStats /></div></section></>;
}

function AdmissionsPage() {
  return <><section className="container admissions-layout"><div className="admission-process"><h2>{pageContent.admissionsProcessTitle}</h2><ol>{pageContent.admissionsProcess.map(item => <li key={item.number}><span>{item.number}</span><div><h3>{item.title}</h3><p>{item.description}</p></div></li>)}</ol></div><AdmissionGuide /></section><section className="container page-section border-top editorial-split"><div><h2>{pageContent.admissionsDetailsTitle}</h2><p className="section-lead">{pageContent.admissionsDetails}</p></div><div className="details-stack"><BatchTimings /><PendingItem item={clientTodos.entranceTimings} /><PendingItem item={clientTodos.fees} /></div></section></>;
}

function ContactPage() {
  return <><section className="container page-section contact-page"><ContactDetails /></section><section className="soft-section"><div className="container editorial-split"><h2>{pageContent.contactVisitTitle}</h2><div className="prose"><p>{pageContent.contactVisit}</p><PageLink href="/admissions/">{pageContent.contactVisitAction}</PageLink></div></div></section></>;
}

const content = { about: AboutPage, courses: CoursesPage, results: ResultsPage, reviews: ReviewsPage, gallery: GalleryPage, admissions: AdmissionsPage, contact: ContactPage };

export default async function ContentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isPage(slug)) notFound();
  const page = pages[slug];
  const Content = content[slug];
  return <main id="main" className={`inner-page ${slug}-page`}><header className="page-hero container"><div><Eyebrow>{page.label}</Eyebrow><h1>{page.title}</h1></div><div className="page-hero-aside"><p>{page.description}</p>{slug !== "admissions" && <div className="page-hero-actions"><DemoLink short /><a className="call-link" href={`tel:+91${site.phones[0]}`}><Phone size={17} aria-hidden="true" />{site.actions.call}</a></div>}</div></header><Content /><DemoBand /></main>;
}
