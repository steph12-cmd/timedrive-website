/**
 * ALL EDITABLE CONTENT LIVES HERE.
 * Text, contact details, services and the About copy come from TIMEDRIVE_WEBSITE_CONTENTS.docx.
 * Anything marked PLACEHOLDER is NOT from the client and must be replaced before launch
 * (see the checklist in README.md).
 */

// Shows a small "Sample" tag on placeholder testimonials/portfolio items.
// Set to false once real content is in.
export const SHOW_PLACEHOLDER_TAGS = true;

// YouTube channel or playlist link. Paste it here once and it is used by the
// "Watch on YouTube" buttons, the Video Coverage card and the footer icon.
// Leave it empty ("") and all of those stay hidden / unlinked.
const YOUTUBE_URL = "";

export const site = {
  name: "TimeDrive",
  tagline: "We don't just provide technology, we drive progress.",
  description:
    "TimeDrive is a technology solutions company in Ikeja, Lagos offering IT infrastructure, CCTV and networking, media production and event solutions, and practical ICT training.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://timedrive.net",

  phones: [
    { display: "0702 609 2114", tel: "+2347026092114" },
    { display: "0702 609 2115", tel: "+2347026092115" },
  ],
  whatsapp: "2347026092114", // international format, digits only, no "+"
  whatsappDisplay: "0702 609 2114",
  emails: ["info@timedrive.net", "adminoffice@timedrive.net"],
  address: "Opebi, Ikeja, Lagos",

  youtubeUrl: YOUTUBE_URL,

  // Paste each page's link into href (e.g. "https://facebook.com/yourpage").
  // An icon only shows in the footer and on the contact page once its href is filled in.
  socials: [
    { name: "Facebook", href: "", icon: "facebook" },
    { name: "Instagram", href: "", icon: "instagram" },
    { name: "YouTube", href: YOUTUBE_URL, icon: "youtube" },
  ],
};

// Only the social links that have a real address
export const activeSocials = site.socials.filter((s) => s.href);

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Ride", href: "/ride" },
  { label: "Training", href: "/training" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
];

export function waLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/* ───────────── Services ───────────── */

export const services = [
  {
    id: "core-technology",
    icon: "cctv",
    title: "Core Technology",
    short: "Reliable technology foundations for your business operations.",
    description:
      "Reliable technology foundations for your business operations: from IT infrastructure and networking to CCTV, intercom and office technology, installed properly and supported afterwards.",
    items: [
      "IT infrastructure setup and support",
      "Computer systems installation and maintenance",
      "Networking solutions",
      "Wifi setup and network configuration",
      "Hardware and software support",
      "Technical consultancy and troubleshooting",
      "Computer workstation installation and configuration",
      "CCTV installation and configuration",
      "Intercom installation",
      "Office technology setup",
      "Hardware installation and configuration",
      "Technology equipment setup and support",
      "E-logistics services",
    ],
    benefits: [
      "Systems set up correctly the first time",
      "Expert help when something goes wrong",
      "Practical, real-world solutions that work today",
    ],
    enquiry: "Core Technology",
  },
  {
    id: "media-production",
    icon: "camera",
    title: "Media Production & Digital Technology",
    short: "Complete media production and event solutions: seen clearly, heard perfectly, remembered beautifully.",
    description:
      "Complete media production and event solutions for corporate organisations, schools, brands and private events. We capture moments, create powerful visual stories, and deliver clear sound and stunning displays. From recording to broadcast, we handle your media from start to finish.",
    items: [
      "Videography for events, weddings, conferences, documentaries and adverts",
      "Video editing and post-production",
      "Promotional videos",
      "Social media content",
      "Photography: portraits, photobooks, events, products and corporate branding",
      "Photo editing",
      "LED screen setup and projection, indoor and outdoor",
      "Professional sound setup: speakers, microphones, mixers and live audio management",
      "Live streaming",
      "Stage lighting support",
      "Full event media coverage",
    ],
    benefits: [
      "Modern equipment and a creative, experienced team",
      "Picture, sound and display handled by one team",
      "Every event seen clearly and heard perfectly",
    ],
    enquiry: "Media Production & Digital Technology",
  },
  {
    id: "training",
    icon: "graduation",
    title: "Educational Academic / Training",
    short: "Practical, career-focused and entrepreneurial skill development for learners and professionals.",
    description:
      "Educational services and practical, career-focused and entrepreneurial skill development for learners and professionals. Our expert team are skilled professionals with hands-on experience and a practical approach.",
    items: [
      "Computer appreciation and ICT training",
      "Digital skills acquisition and certification courses",
      "Academic project support and research assistance",
      "Corporate staff training and workshops",
      "Entrepreneurial skill development",
    ],
    benefits: [
      "Taught by professionals with hands-on experience",
      "Practical, real-world skills for work and business",
      "Open to learners, professionals and organisations",
    ],
    enquiry: "Educational Academic / Training",
  },
];

/* ───────────── Training programmes ─────────────
 * Programme names come from the client's brief.
 * PLACEHOLDER: the short descriptions, skills, durations and formats are sample text.
 * Confirm or replace them with TimeDrive's real programme details.
 */

export const trainingProgrammes = [
  {
    id: "ict",
    icon: "monitor",
    title: "Computer Appreciation & ICT Training",
    description: "A practical introduction to computers and everyday ICT for beginners and improvers.",
    skills: ["Using a computer confidently", "Office and productivity tools", "Internet and email basics", "Staying safe online"],
    duration: "4 weeks",
    format: "Theory sessions + hands-on practice",
  },
  {
    id: "digital-skills",
    icon: "graduation",
    title: "Digital Skills & Certification Courses",
    description: "Career-focused digital skills courses with certification on completion.",
    skills: ["In-demand digital skills", "Practical projects", "Certification preparation", "Portfolio-ready work"],
    duration: "6 weeks",
    format: "Instructor-led, practical projects",
  },
  {
    id: "academic-support",
    icon: "book",
    title: "Academic Project Support & Research Assistance",
    description: "Guidance for students and researchers on planning, researching and presenting academic projects.",
    skills: ["Planning a project", "Research methods", "Organising and presenting findings", "Using tools to analyse data"],
    duration: "Flexible",
    format: "One-on-one or small group support",
  },
  {
    id: "corporate",
    icon: "users",
    title: "Corporate Staff Training & Workshops",
    description: "Tailored training and workshops that help your team work better with technology.",
    skills: ["Training matched to your team", "Practical, real-world exercises", "Workplace technology skills", "Hands-on team workshops"],
    duration: "1–3 days",
    format: "On-site or at our venue",
  },
  {
    id: "entrepreneurial",
    icon: "sparkles",
    title: "Entrepreneurial Skill Development",
    description: "Practical skills for people who want to start or grow a business in the digital age.",
    skills: ["Business fundamentals", "Digital tools for business", "Practical, career-focused skills", "Real-world case work"],
    duration: "4 weeks",
    format: "Workshops + practical sessions",
  },
];

/* ───────────── Why choose us ─────────────
 * Written as promises of approach, not invented statistics. */

export const whyChoose = [
  { icon: "layers", title: "Technology, media and training", text: "Three service areas under one roof, so you deal with one dependable partner." },
  { icon: "hand", title: "Hands-on experts", text: "A team of skilled professionals with hands-on experience and a practical approach." },
  { icon: "shield", title: "Solutions that work", text: "Real-world solutions that work today and prepare you for tomorrow." },
  { icon: "message", title: "Easy to reach", text: "Call, WhatsApp, email or send an enquiry through the website and we'll respond." },
];

/* ───────────── About ───────────── */

export const about = {
  who:
    "TimeDrive is a technology solutions company committed to helping individuals, businesses and institutions stay ahead in a fast-changing digital world.",
  background:
    "We combine innovation, expertise and practical training to deliver solutions that work today and prepare you for tomorrow. At TimeDrive, we do not just provide technology, we drive progress.",
  mission:
    "To provide accessible core technology, innovative media and digital solutions, and quality education that drives growth and productivity.",
  vision:
    "To become a leading technology, media services and training hub that empowers people for success in the digital age.",
  // PLACEHOLDER: values and approach were not in the client's brief. Edit to match the company.
  values: [
    { title: "Innovation", text: "We use modern equipment and fresh thinking to solve real problems." },
    { title: "Expertise", text: "Skilled professionals with hands-on experience." },
    { title: "Practicality", text: "Real-world solutions, not just theory." },
    { title: "Progress", text: "We aim to drive growth and productivity for every client." },
  ],
  approach: [
    { step: "Listen", text: "We start by understanding your goals, audience and budget." },
    { step: "Plan", text: "We agree scope, timeline and deliverables before work begins." },
    { step: "Deliver", text: "Our team executes carefully, keeping you updated along the way." },
    { step: "Support", text: "We hand over clearly and remain available after delivery." },
  ],
  audiences: [
    "Small and medium-sized businesses",
    "Corporate organisations",
    "Churches and religious organisations",
    "Educational institutions",
    "Event organisers",
    "Individuals interested in training",
  ],
};

/* ───────────── Portfolio ─────────────
 * PLACEHOLDER: swap titles for real projects and add `image` (a path in /public or a
 * Cloudinary URL). Items without an image show a styled placeholder tile.
 */

export const portfolioCategories = [
  "Photography",
  "Video Coverage",
  "Graphic Design",
  "CCTV",
  "Networking & Workstations",
] as const;
export type PortfolioCategory = (typeof portfolioCategories)[number];

export type PortfolioItem = {
  id: string;
  title: string;
  category: PortfolioCategory;
  description: string;
  image?: string;
  href?: string; // if set, the card opens this link in a new tab
  featured?: boolean;
};

export const portfolio: PortfolioItem[] = [
  // All video work is combined into ONE card that opens the YouTube channel.
  // (It links to site.youtubeUrl, so set that above. Add `image` for a thumbnail.)
  { id: "video", title: "Video Coverage", category: "Video Coverage", image: "/images/portfolio/video.jpeg", description: "Events, weddings, conferences, adverts and more. Watch our work on YouTube.", href: site.youtubeUrl || undefined, featured: true },
  { id: "p1", title: "Corporate Portraits & Branding Shoot", category: "Photography", image: "/images/portfolio/photo.jpeg", description: "Studio-quality portraits for a growing company.", featured: true },
  { id: "p5", title: "Brand Identity & Collateral", category: "Graphic Design", image: "/images/portfolio/brand.jpeg", description: "Logo, colour system and printed materials.", featured: true },
  { id: "p4", title: "Office CCTV Installation", category: "CCTV", image: "/images/portfolio/cctv.jpeg", description: "Multi-camera CCTV system with remote viewing.", featured: true },
  { id: "p6", title: "Office Network & Workstations", category: "Networking & Workstations", image: "/images/portfolio/networking.jpeg", description: "Structured network and workstation deployment.", featured: true },
  { id: "p7", title: "Product Photography Set", category: "Photography", image: "/images/portfolio/product.jpeg", description: "Clean, consistent product imagery for online sales.", featured: true },
  { id: "p9", title: "Social Media Content Pack", category: "Graphic Design", image: "/images/portfolio/social-media.jpeg", description: "A month of branded social posts and short videos." },
  { id: "p10", title: "School Campus CCTV", category: "CCTV", image: "/images/portfolio/school-cctv.jpeg", description: "Perimeter and corridor camera coverage." },
  { id: "p12", title: "Wifi & Network Configuration", category: "Networking & Workstations", image: "/images/portfolio/wifi.jpeg", description: "Reliable wireless coverage across a multi-room office." },
];

/* ───────────── Testimonials ─────────────
 * PLACEHOLDER: these are sample quotes. Replace with real client feedback. */

export const testimonials = [
  { quote: "The team covered our event beautifully and the sound and screens were spot on. We would hire them again.", name: "Sample Client", role: "Event Organiser" },
  { quote: "Our CCTV and network were set up cleanly and we were shown exactly how to use everything.", name: "Sample Client", role: "Business Owner" },
  { quote: "The training was practical from day one. I left with skills I now use every week.", name: "Sample Client", role: "Trainee" },
];