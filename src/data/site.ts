// All institute facts, page copy, client placeholders and contact links live here.
// Do not substitute information from another similarly named institute.
export const WHATSAPP_NUMBER = "918080790269";
export const WHATSAPP_MESSAGE = "Hi, I'd like to book a free demo class at The Unique Tutorials, Sector 20 Kharghar";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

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
    description: "Coaching classes in Kharghar, Sector 20: Std V–X, XI–XII Science and JEE NEET coaching Kharghar. CBSE ICSE tuition Kharghar and State Board. Book a free demo class.",
    keywords: ["coaching classes in Kharghar", "JEE NEET coaching Kharghar", "CBSE ICSE tuition Kharghar", "The Unique Tutorials Sector 20"],
  },
  navigation: [
    { label: "Programs", href: "#programs" },
    { label: "Our approach", href: "#approach" },
    { label: "Results", href: "#results" },
    { label: "Visit us", href: "#contact" },
  ],
  actions: { demo: "Book a Free Demo Class", shortDemo: "Book a free demo", call: "Call Now", directions: "Get directions", whatsapp: "Book a free demo on WhatsApp", menu: "Open navigation", closeMenu: "Close navigation", skip: "Skip to content", learn: "Explore our programs" },
  hero: {
    eyebrow: "The Unique Tutorials · Sector 20, Kharghar",
    title: "Great results start with the",
    emphasis: "right guidance.",
    description: "School subjects, board exams, JEE and NEET. Experienced teachers and a clear learning routine, with parents involved along the way.",
    note: "Std V–XII · CBSE, ICSE & State Board",
    caption: "Illustrative study image",
    achievement: { label: "A record of achievement", value: 90, suffix: "%+", description: "scorers across CBSE, ICSE & State boards", source: "From our 2017–2022 topper boards" },
  },
  imagery: { study: { src: "/images/study-notebook.webp", smallSrc: "/images/study-notebook-small.webp", width: 1080, height: 720, alt: "An open squared notebook, a navy pen and a transparent ruler on a white desk.", source: "AI-generated illustrative study image; not an institute photograph." } },
  trust: { rating: "Google reviews", boards: "School boards", exams: "Entrance preparation", examsValue: "IIT-JEE & NEET" },
  programs: {
    eyebrow: "Our programs",
    title: "From school subjects\nto entrance exams.",
    description: "From all-subject tuition to Science and entrance preparation. Find the program for your child’s next step.",
    inquire: "Discuss this program",
    items: [
      { number: "01", title: "Std V–X", subtitle: "Build the foundation", description: "All subjects. A place to develop understanding, prepare for school assessments and work towards board exams.", tags: ["CBSE", "ICSE", "State Board"], className: "foundation" },
      { number: "02", title: "Std XI–XII", footerTitle: "Std XI–XII Science", subtitle: "Take science further", description: "Science coaching for the next stage of school and the choices that follow.", tags: ["Science"], className: "science" },
      { number: "03", title: "IIT-JEE", subtitle: "For the engineering aspirant", description: "Preparation for students working towards the engineering entrance examination.", tags: ["Engineering entrance"], className: "jee" },
      { number: "04", title: "NEET", subtitle: "For the medical aspirant", description: "Preparation for students working towards the medical entrance examination.", tags: ["Medical entrance"], className: "neet" },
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
      { number: "01", title: "Assess", cadence: "Weekly tests", description: "Regular assessment tests give students a chance to put their learning into practice." },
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
    features: [ { title: "AC classrooms", description: "Air-conditioned learning spaces." }, { title: "CCTV across the premises", description: "CCTV coverage throughout the centre." } ],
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
      { question: "Which classes and boards do you teach?", answer: "We offer all-subject coaching for Std V–X across CBSE, ICSE and State Board, and Science coaching for Std XI–XII." },
      { question: "Do you offer IIT-JEE and NEET preparation?", answer: "Yes. IIT-JEE and NEET are among our programs. Contact the Sector 20 centre to discuss these programs." },
      { question: "Can my child attend a free demo class?", answer: "Yes, free demo classes are available. Book on WhatsApp or call 8080790269 / 9136712616." },
      { question: "How will I stay informed about my child’s progress?", answer: "The institute conducts weekly assessment tests, provides monthly progress reports and holds regular parent–teacher meetings." },
      { question: "What facilities are available at the centre?", answer: "The centre has AC classrooms and CCTV across the premises." },
      { question: "Where is The Unique Tutorials located?", answer: "Shop No. 36/37, Twins Tower, Plot No. 57, Sector 20, Kharghar, Navi Mumbai, Maharashtra 410210." },
    ],
  },
  contact: { eyebrow: "Location & contact", title: "Visit us\nin Sector 20.", addressLabel: "Find us", phoneLabel: "Let’s talk", emailLabel: "Write to us", mapTitle: "Google Map showing The Unique Tutorials address in Sector 20, Kharghar", mapLoad: "View interactive Google Map", mapNote: "Load the map to explore our location.", mapPlace: "Twins Tower", mapArea: "Sector 20 · Kharghar" },
  footer: { description: "Std V–XII · IIT-JEE · NEET", location: "Sector 20, Kharghar · Navi Mumbai", rights: "The Unique Tutorials. All rights reserved.", backTop: "Back to top", programsTitle: "Our programs", contactTitle: "Stay connected" },
  ui: { pending: "TODO(client)", pendingLabel: "Awaiting client details", photo: "Photo to come", portrait: "Faculty portrait", board: "Board", percentage: "Percentage", scorePending: "Verified score pending", namePending: "Student name pending", arrowNext: "Next step", photoPlaceholder: "Real photo placeholder", mainNav: "Main navigation", mobileNav: "Mobile navigation", trust: "Institute at a glance", panelIndex: "UT / 01" },
} as const;

// Unconfirmed content stays explicit. Never infer identities, marks, counts or prices.
export const clientTodos = {
  toppers2025: { label: "2025 toppers", detail: "TODO(client): supply verified student names, percentages, board tags, photos and permission to publish.", boards: ["CBSE", "ICSE", "State Board"] },
  faculty: { label: "Faculty profiles", detail: "TODO(client): supply faculty names, subjects, qualifications, experience and approved portraits." },
  batchTimings: { label: "Batch timings", detail: "TODO(client): confirm current days and times for each program." },
  fees: { label: "Fees", detail: "TODO(client): confirm the current fee structure for each program." },
  classroomCount: { label: "Classroom count", detail: "TODO(client): confirm the number of classrooms." },
  batchSize: { label: "Batch size", detail: "TODO(client): confirm student capacity for each batch." },
  testimonials: { label: "Parent & student experiences", detail: "TODO(client): supply authentic testimonials and consent to publish. No testimonials have been added." },
  photos: {
    hero: { label: "Learning at The Unique Tutorials", detail: "TODO(client): real classroom photo" },
    classroom: { label: "Inside the classroom", detail: "TODO(client): real classroom photo" },
    campus: { label: "Your Sector 20 centre", detail: "TODO(client): real centre / exterior photo" },
    toppers: { label: "The achievers’ wall", detail: "TODO(client): real 2017–2022 topper-board photos" },
  },
  commerce: { label: "XI–XII Commerce · unconfirmed", detail: "TODO(client): confirm whether Commerce is offered. It is not listed as an available program." },
  entranceDelivery: { label: "JEE / NEET delivery · unconfirmed", detail: "TODO(client): confirm whether preparation is in-house or through a tie-up." },
  meritConcession: { label: "Merit concession up to 20% · unconfirmed", detail: "TODO(client): confirm eligibility, amount and terms before enabling.", enabled: false },
  establishment: { label: "Year of establishment", detail: "TODO(client): confirm the establishment year. Do not display.", value: null },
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
