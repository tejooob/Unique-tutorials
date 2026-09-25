// All institute facts, page copy, client placeholders and contact links live here.
// Do not substitute information from another similarly named institute.
export const WHATSAPP_NUMBER = "918080790269";
export const WHATSAPP_MESSAGE = "Hi, I'd like to book a free demo class at The Unique Tutorials, Sector 20 Kharghar";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
export function courseEnquiryUrl(course: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`${WHATSAPP_MESSAGE}\n\nCourse: ${course}`)}`;
}

export const batchSchedule = {
  label: "Batch timings",
  school: { label: "Std VII–X", hours: "4:00–8:00 PM" },
  science: { label: "Std XI–XII Science", hours: "5:00–9:00 PM" },
} as const;

export const site = {
  name: "The Unique Tutorials",
  tagline: "...the perfect guidance",
  location: "Sector 20, Kharghar",
  address: "Shop No. 36/37, Twins Tower, Plot No. 57, Sector 20, Kharghar, Navi Mumbai, Maharashtra 410210",
  phones: ["8080790269", "9136712616"],
  email: "utsec20@gmail.com",
  rating: { value: "4.7", reviews: "226", label: "Google reviews" },
  boards: ["CBSE", "ICSE", "State Board"],
  seo: {
    title: "The Unique Tutorials | Coaching Classes in Kharghar, Sector 20",
    description: "Coaching classes in Kharghar, Sector 20: Std VII–X all subjects, XI–XII Science and in-house JEE NEET coaching. CBSE ICSE tuition Kharghar and State Board. Book a free demo class.",
    keywords: ["coaching classes in Kharghar", "JEE NEET coaching Kharghar", "CBSE ICSE tuition Kharghar", "The Unique Tutorials Sector 20"],
  },
  navigation: [
    { label: "About", href: "/about/" },
    { label: "Courses", href: "/courses/" },
    { label: "Results", href: "/results/" },
    { label: "Reviews", href: "/reviews/" },
    { label: "Gallery", href: "/gallery/" },
    { label: "Admissions", href: "/admissions/" },
    { label: "Contact", href: "/contact/" },
  ],
  actions: { demo: "Book a Free Demo Class", shortDemo: "Book a free demo", call: "Call Now", directions: "Get directions", whatsapp: "Book a free demo on WhatsApp", menu: "Open navigation", closeMenu: "Close navigation", skip: "Skip to content", learn: "Explore our programs" },
  hero: {
    eyebrow: "The Unique Tutorials · Sector 20, Kharghar",
    title: "Great results start with the",
    emphasis: "right guidance.",
    description: "School subjects, board exams, JEE and NEET. Experienced teachers and a clear learning routine, with parents involved along the way.",
    note: "VII–X · XI–XII Science · CBSE, ICSE & State Board",
    caption: "Illustrative study image",
    achievement: { label: "A record of achievement", value: 90, suffix: "%+", description: "scorers across CBSE, ICSE & State boards", source: "From our 2017–2022 topper boards" },
  },
  imagery: { study: { src: "/images/study-notebook.webp", smallSrc: "/images/study-notebook-small.webp", width: 1080, height: 720, alt: "An open squared notebook, a navy pen and a transparent ruler on a white desk.", source: "AI-generated illustrative study image; not an institute photograph." } },
  trust: { rating: "Google reviews", boards: "School boards", exams: "In-house preparation", examsValue: "IIT-JEE & NEET" },
  programs: {
    eyebrow: "Our programs",
    title: "From school subjects\nto entrance exams.",
    description: "From all-subject tuition to Science and entrance preparation. Find the program for your child’s next step.",
    inquire: "Discuss this program",
    items: [
      { number: "01", title: "Std VII–X", subtitle: "Build the foundation", description: "All subjects, with two tests each week and extra lectures for students who need more support.", tags: ["CBSE", "ICSE", "State Board"], timing: batchSchedule.school.hours, className: "foundation" },
      { number: "02", title: "Std XI–XII", footerTitle: "Std XI–XII Science", subtitle: "Take science further", description: "Science coaching for the next stage of school and the choices that follow.", tags: ["Science"], timing: batchSchedule.science.hours, className: "science" },
      { number: "03", title: "IIT-JEE", subtitle: "For the engineering aspirant", description: "In-house preparation for students working towards the engineering entrance examination.", tags: ["In-house", "Engineering entrance"], className: "jee" },
      { number: "04", title: "NEET", subtitle: "For the medical aspirant", description: "In-house preparation for students working towards the medical entrance examination.", tags: ["In-house", "Medical entrance"], className: "neet" },
    ],
    detailsTitle: "Batch & admission details",
    detailsIntro: "Speak with us about the program that fits your child.",
  },
  approach: {
    eyebrow: "How we teach",
    title: "Clear goals.\nRegular feedback.",
    description: "A steady rhythm of assessment, progress reports and conversations with parents.",
    teacherLabel: "Qualified & experienced teachers",
    steps: [
      { number: "01", title: "Assess", cadence: "Two tests each week", description: "Two tests each week help identify where each student needs more practice. Extra lectures provide additional support." },
      { number: "02", title: "Review", cadence: "Monthly reports", description: "Progress reports help parents follow their child’s learning each month." },
      { number: "03", title: "Discuss", cadence: "Regular PTMs", description: "Parent–teacher meetings keep families involved in the next steps." },
    ],
  },
  results: {
    eyebrow: "Student achievement",
    title: "Hard work,\nrecognised.",
    description: "Results across CBSE, ICSE and State boards.",
    year: "2025", label: "Topper details to be confirmed",
    archive: "Achievers since 2017",
    archiveDescription: "Our 2017–2022 topper boards feature many 90%+ scorers across CBSE, ICSE and State boards.",
    archiveRange: "2017 — 2022",
  },
  faculty: {
    eyebrow: "Our faculty",
    title: "The people\nbehind the teaching.",
    description: "Our teachers are qualified and experienced. Meet the people guiding your child’s learning here.",
    label: "Meet the faculty",
  },
  campus: {
    eyebrow: "Campus & safety",
    title: "A closer look\nat our centre.",
    description: "Visit our Sector 20 centre and see the learning environment for yourself.",
    features: [ { title: "11 AC classrooms", description: "Air-conditioned learning spaces at our Sector 20 centre." }, { title: "CCTV across the premises", description: "CCTV coverage throughout the centre." }, { title: "A library for our students", description: "A separate place for self-study when studying at home is difficult." } ],
    photoCaption: "The Unique Tutorials · Sector 20, Kharghar",
  },
  demo: {
    eyebrow: "Come experience a class",
    title: "Start with\na free demo.",
    description: "Experience a free demo class. Meet us, ask your questions and find the right starting point for your child.",
    note: "Free demo classes available",
  },
  testimonials: {
    eyebrow: "Parent & student experiences",
    title: "From our\nlearning community.",
    description: "Parent and student experiences will be shared here, with their permission.",
    ratingCaption: "The Unique Tutorials on Google",
  },
  faq: {
    eyebrow: "Frequently asked questions",
    title: "A few things\nto know.",
    items: [
      { question: "Which classes and boards do you teach?", answer: "We offer all-subject coaching for Std VII–X across CBSE, ICSE and State Board, and Science coaching for Std XI–XII." },
      { question: "Do you offer IIT-JEE and NEET preparation?", answer: "Yes. Both IIT-JEE and NEET preparation are taught in-house at The Unique Tutorials." },
      { question: "Can my child attend a free demo class?", answer: "Yes, free demo classes are available. Book on WhatsApp or call 8080790269 / 9136712616." },
      { question: "What are the school batch timings?", answer: `${batchSchedule.school.label} classes run from ${batchSchedule.school.hours}. ${batchSchedule.science.label} classes run from ${batchSchedule.science.hours}. Contact the centre to arrange a free demo.` },
      { question: "How will I stay informed about my child’s progress?", answer: "Students take two tests each week. Parents receive monthly test reports and can discuss progress at regular PTMs. Biometric arrival and departure records are shared at month end, and late arrivals are notified in the WhatsApp group." },
      { question: "How large are the batches?", answer: "Batches have 15–20 students, with a maximum of 20, so teachers can focus on each child." },
      { question: "What facilities are available at the centre?", answer: "The centre has 11 AC classrooms, CCTV across the premises, biometric attendance and a separate library exclusively for our students." },
      { question: "How are classes arranged around school exams?", answer: "Classes are arranged daily around school examinations, with separate groups during exam periods when needed. The syllabus is completed by the end of October, and classes continue through the final exams. There is a 15-day summer holiday and a one-week Diwali holiday." },
      { question: "Where is The Unique Tutorials located?", answer: "Shop No. 36/37, Twins Tower, Plot No. 57, Sector 20, Kharghar, Navi Mumbai, Maharashtra 410210." },
    ],
  },
  contact: { eyebrow: "Location & contact", title: "Visit us\nin Sector 20.", addressLabel: "Find us", phoneLabel: "Let’s talk", emailLabel: "Write to us", mapTitle: "Google Map showing The Unique Tutorials address in Sector 20, Kharghar", mapLoad: "View interactive Google Map", mapNote: "Load the map to explore our location.", mapPlace: "Twins Tower", mapArea: "Sector 20 · Kharghar" },
  footer: { description: "VII–X · XI–XII Science · IIT-JEE · NEET", location: "Sector 20, Kharghar · Navi Mumbai", rights: "The Unique Tutorials. All rights reserved.", backTop: "Back to top", programsTitle: "Explore", contactTitle: "Stay connected" },
  ui: { pending: "TODO(client)", pendingLabel: "Awaiting client details", photo: "Photo to come", portrait: "Faculty portrait", board: "Board", percentage: "Percentage", scorePending: "Verified score pending", namePending: "Student name pending", arrowNext: "Next step", photoPlaceholder: "Real photo placeholder", mainNav: "Main navigation", mobileNav: "Mobile navigation", trust: "Institute at a glance", panelIndex: "UT / 01" },
} as const;

// Unconfirmed content stays explicit. Never infer identities, marks, counts or prices.
export const clientTodos = {
  toppers2025: { label: "2025 toppers", detail: "TODO(client): supply verified student names, percentages, board tags, photos and permission to publish.", boards: ["CBSE", "ICSE", "State Board"] },
  faculty: { label: "Faculty profiles", detail: "TODO(client): supply faculty names, subjects, qualifications, experience and approved portraits." },
  entranceTimings: { label: "IIT-JEE & NEET batch timings", detail: "TODO(client): confirm batch timings for IIT-JEE and NEET." },
  fees: { label: "Fees", detail: "TODO(client): confirm the current fee structure for each program." },
  testimonials: { label: "Parent & student experiences", detail: "TODO(client): supply authentic testimonials and consent to publish. No testimonials have been added." },
  photos: {
    hero: { label: "Learning at The Unique Tutorials", detail: "TODO(client): real classroom photo" },
    classroom: { label: "Inside the classroom", detail: "TODO(client): real classroom photo" },
    campus: { label: "Your Sector 20 centre", detail: "TODO(client): real centre / exterior photo" },
    toppers: { label: "The achievers’ wall", detail: "TODO(client): real 2017–2022 topper-board photos" },
    library: { label: "Space for self-study", detail: "TODO(client): real student library photo" },
    annualDay: { label: "Annual Day & Prize Distribution", detail: "TODO(client): approved January event photos and permissions" },
    activities: { label: "Beyond the classroom", detail: "TODO(client): approved extracurricular activity photos and permissions" },
  },
  commerce: { label: "XI–XII Commerce · unconfirmed", detail: "TODO(client): confirm whether Commerce is offered. It is not listed as an available program." },
  meritConcession: { label: "Merit concession up to 20% · unconfirmed", detail: "TODO(client): confirm eligibility, amount and terms before enabling.", enabled: false },
  establishment: { label: "Year of establishment", detail: "TODO(client): confirm the establishment year. Do not display.", value: null },
} as const;

export const SITE_URL = "https://the-unique-tutorials-sector20.tejobirb.chatgpt.site";

export const learning = {
  stats: [
    { value: "15–20", label: "students per batch", detail: "Maximum 20, for attention to each child." },
    { value: "2", label: "tests every week", detail: "Regular practice, followed by feedback." },
    { value: "11", label: "classrooms", detail: "Air-conditioned spaces for learning." },
  ],
  personal: { title: "More attention. More chances to ask.", description: "With 15–20 students in a batch, teachers can focus on each child. Extra lectures help students who need more time with a topic." },
  calendarTitle: "A routine that follows the school year.",
  calendarIntro: "Daily classes are arranged around school examinations. During exams, groups can be divided to match students’ school schedules.",
  calendar: [
    { label: "Through the year", title: "Daily learning", description: "Classes run through the academic year, with a 15-day summer holiday and a one-week Diwali holiday." },
    { label: "By the end of October", title: "Syllabus complete", description: "The school syllabus is completed by the end of October. Classes continue until the final exams." },
    { label: "Each month", title: "Progress shared", description: "Parents receive the results of all tests, along with biometric arrival and departure records." },
  ],
  attendance: { title: "Parents stay in the picture.", description: "Biometric attendance records when each student arrives and leaves. Parents receive these records at the end of the month. If a student is late, a message is posted in the WhatsApp group.", note: "Monthly test reports and regular PTMs keep the conversation about learning going." },
  beyond: { title: "Room for talents beyond studies.", description: "Students have a platform to showcase their extracurricular abilities. Our Annual Day and Prize Distribution takes place in January, recognising the best students of each class and board toppers.", note: "Best students are also recognised every month to keep students motivated." },
  library: { title: "A quiet place to keep going.", description: "Our separate library is exclusively for our students, giving them a place for self-study when studying at home is difficult." },
} as const;

export const pages = {
  about: { label: "About us", title: "Every student.\nEvery step of the way.", description: "Small batches, experienced teachers and a routine that keeps parents involved. Get to know The Unique Tutorials in Sector 20, Kharghar.", seoTitle: "About The Unique Tutorials | Sector 20, Kharghar" },
  courses: { label: "Our courses", title: "Find your\nnext step.", description: "All subjects for Std VII–X. Science for XI–XII. In-house IIT-JEE and NEET preparation, here in Sector 20, Kharghar.", seoTitle: "Courses | CBSE ICSE Tuition & JEE NEET Coaching Kharghar" },
  results: { label: "Results & recognition", title: "Effort deserves\nto be recognised.", description: "Explore our record of achievement across CBSE, ICSE and State boards, and how we celebrate students throughout the year.", seoTitle: "Results & Toppers | The Unique Tutorials, Kharghar" },
  reviews: { label: "Reviews & testimonials", title: "The families\nbehind our community.", description: "A learning journey is shared by students, parents and teachers. Here is where their experiences will be collected.", seoTitle: "Reviews & Testimonials | The Unique Tutorials, Sector 20" },
  gallery: { label: "Life at The Unique Tutorials", title: "A place to learn.\nA place to belong.", description: "Our classrooms, student library and celebrations in Sector 20. Real photographs will be added here as they are approved.", seoTitle: "Campus & Gallery | The Unique Tutorials, Kharghar" },
  admissions: { label: "Admissions", title: "Start with\na free demo class.", description: "Tell us what your child is studying. We’ll help you prepare an enquiry and connect with the Sector 20 centre on WhatsApp.", seoTitle: "Admissions & Free Demo | The Unique Tutorials, Kharghar" },
  contact: { label: "Contact us", title: "Let’s talk about\nyour child’s next step.", description: "Visit our Sector 20 centre, call us or book a free demo class on WhatsApp.", seoTitle: "Contact & Directions | The Unique Tutorials, Sector 20" },
} as const;

export type PageSlug = keyof typeof pages;

export const pageContent = {
  homeLinks: { about: "Explore our approach", courses: "View all courses", results: "See results & recognition", gallery: "Explore the gallery", reviews: "Visit our reviews page" },
  courseIntro: "Four pathways. One focus: the student.",
  courseSupportTitle: "Support around every class.",
  courseSupport: ["Batches of 15–20 students, maximum 20", "Two tests each week and monthly reports", "Extra lectures for students needing support", "Regular parent–teacher meetings"],
  courseDiscuss: "Enquire about this course",
  courseAvailability: "School batch timings are listed here. Contact the centre about IIT-JEE and NEET schedules, demo availability and fees.",
  aboutFaculty: "Meet the teachers",
  resultsArchiveTitle: "A record across three boards.",
  resultsPendingTitle: "2025 topper details",
  resultsRecognitionTitle: "Recognition, throughout the year.",
  reviewsLabel: "Google rating",
  reviewsCount: "226 reviews",
  reviewsPromptTitle: "Experience a class for yourself.",
  reviewsPrompt: "A free demo is a chance to see the teaching, meet us and discuss your child’s needs.",
  galleryCategories: ["Classrooms", "Centre", "Student library", "Achievements", "Annual Day", "Activities"],
  contactVisitTitle: "Planning your visit?",
  contactVisit: "Call or send a WhatsApp message to arrange a free demo before you come.",
  contactVisitAction: "Plan your free demo",
  admissionsProcessTitle: "From your first question to the right class.",
  admissionsProcess: [
    { number: "01", title: "Share your child’s needs", description: "Choose the class, board and study goal below, then send your enquiry on WhatsApp." },
    { number: "02", title: "Arrange a free demo", description: "Speak with the centre to confirm availability and a suitable demo class." },
    { number: "03", title: "Discuss the next step", description: "Review the batch timings and ask about fees before deciding on admission." },
  ],
  admissionsDetailsTitle: "Before you decide",
  admissionsDetails: "School batch timings are listed here. The centre will confirm demo availability, entrance-batch schedules and fees directly. Opening WhatsApp prepares your enquiry; your place is confirmed by the institute.",
} as const;

export const admissionGuide = {
  title: "Prepare your demo enquiry",
  intro: "Three short steps. No contact details needed here.",
  steps: ["Class & board", "Study goal", "Your enquiry"],
  classLabel: "Your child’s class",
  boardLabel: "School board",
  classPlaceholder: "Choose a class",
  boardPlaceholder: "Choose a board",
  classes: ["VII", "VIII", "IX", "X", "XI", "XII"],
  boardOptions: [...site.boards, "Need guidance"],
  scienceBoardOptions: ["CBSE", "State Board", "Need guidance"],
  schoolGoals: ["All-subject support", "Board exam preparation", "Help choosing a course"],
  scienceGoals: ["XI–XII Science", "IIT-JEE preparation", "NEET preparation", "Help choosing a course"],
  goalTitle: "What would you like help with?",
  goalNote: "Choose your main goal. You can discuss other questions with us on WhatsApp.",
  selectionError: "Please choose a class and board to continue.",
  goalError: "Please choose a study goal to continue.",
  next: "Continue",
  back: "Back",
  edit: "Edit selections",
  send: "Continue on WhatsApp",
  summaryTitle: "Your enquiry is ready to send.",
  summaryIntro: "Check your selections, then open WhatsApp. You can edit the message there before sending it.",
  summaryLabels: ["Class", "Board", "Study goal"],
  messageLabel: "Message preview",
  availabilityNote: "The centre will reply to confirm demo availability and fees.",
  alternative: "Prefer to speak with us?",
  progressLabel: "Enquiry progress",
  stepLabel: "Step",
  ofLabel: "of",
  standard: "Std",
  message: { class: "Class", board: "Board", goal: "Study goal", ending: "Please share the available demo timings and admission details." },
} as const;

const mapQuery = encodeURIComponent(site.address);
export const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
export const MAP_EMBED_URL = `https://www.google.com/maps?q=${mapQuery}&output=embed`;

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["EducationalOrganization", "LocalBusiness"],
  name: site.name,
  description: site.seo.description,
  telephone: site.phones.map(phone => `+91${phone}`),
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Shop No. 36/37, Twins Tower, Plot No. 57, Sector 20",
    addressLocality: "Kharghar, Navi Mumbai",
    addressRegion: "Maharashtra",
    postalCode: "410210",
    addressCountry: "IN",
  },
  hasMap: MAP_URL,
};
