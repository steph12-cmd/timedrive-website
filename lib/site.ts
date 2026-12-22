/**
 * ALL EDITABLE CONTENT LIVES HERE.
 * Anything marked PLACEHOLDER is not from the project brief and must be replaced
 * with real TimeDrive details before launch (see README.md checklist).
 */

// Shows a small "Sample" tag on placeholder testimonials/portfolio items.
// Set to false once real content is in.
export const SHOW_PLACEHOLDER_TAGS = true;

export const site = {
  name: "TimeDrive",
  tagline: "Media production, media training and technology installation.",
  description:
    "TimeDrive is a professional media production, media training and technology installation company: photography, videography, graphic design, CCTV, networking and workstation setup.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://timedrive.com",

  // PLACEHOLDER contact details
  phoneDisplay: "+234 800 000 0000",
  phone: "+2348000000000",
  whatsapp: "2348000000000", // international format, digits only, no "+"
  email: "hello@timedrive.com",
  address: "Business address to be confirmed",
  city: "Nigeria",
  hours: "Mon – Sat, 9:00am – 6:00pm",

  // PLACEHOLDER social links (remove any you don't use)
  socials: [
    { name: "Instagram", href: "https://instagram.com/timedrive", icon: "instagram" },
    { name: "Facebook", href: "https://facebook.com/timedrive", icon: "facebook" },
    { name: "YouTube", href: "https://youtube.com/@timedrive", icon: "youtube" },
    { name: "LinkedIn", href: "https://linkedin.com/company/timedrive", icon: "linkedin" },
  ],
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Media Training", href: "/training" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
];

export function waLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/* ───────────── Services (from brief, section 2) ───────────── */

export const services = [
  {
    id: "media-production",
    icon: "camera",
    title: "Media Coverage & Production",
    short: "Photography, video and design that make people, brands and events look their best.",
    description:
      "Professional media coverage and creative production for individuals, businesses, organisations and events. From a single shoot to full campaign content, we handle capture, editing and finishing.",
    items: [
      "Professional photography",
      "Videography and video production",
      "Event coverage",
      "Corporate and promotional videos",
      "Graphic design",
      "Social media content creation",
      "Video editing and post-production",
      "Branding and visual communication designs",
    ],
    benefits: [
      "Polished visuals that build trust with your audience",
      "One team for capture, editing and design",
      "Content ready for web, social and broadcast",
    ],
    enquiry: "Media Coverage & Production",
  },
  {
    id: "media-training",
    icon: "graduation",
    title: "Media Training",
    short: "Practical programmes that turn beginners into confident creators.",
    description:
      "Practical training programmes that equip individuals with creative and technical media production skills. Every programme combines theoretical knowledge with hands-on practice.",
    items: [
      "Photography training",
      "Videography and video editing",
      "Graphic design",
      "Visual storytelling",
      "Media production techniques",
      "Content creation",
    ],
    benefits: [
      "Theory paired with real, hands-on practice",
      "Skills you can use for work, business or ministry",
      "Learn from working media professionals",
    ],
    enquiry: "Media Training",
  },
  {
    id: "technology",
    icon: "cctv",
    title: "Technology Installation & Solutions",
    short: "Reliable CCTV, networking and office technology, installed and configured properly.",
    description:
      "Technology installation and setup for individuals, businesses, institutions and organisations, with the configuration and support to keep everything running.",
    items: [
      "Computer workstation installation and configuration",
      "CCTV installation and configuration",
      "Router installation and network configuration",
      "Networking solutions",
      "Office technology setup",
      "Hardware installation and configuration",
      "Technology equipment setup and support",
    ],
    benefits: [
      "Systems set up correctly the first time",
      "Clear explanation of how to use what we install",
      "Ongoing setup and support when you need it",
    ],
    enquiry: "Technology Installation & Solutions",
  },
];

/* ───────────── Training programmes ─────────────
 * PLACEHOLDER: durations and skills lists are sample values. Fees are not shown.
 * Replace with TimeDrive's real programme details.
 */

export const trainingProgrammes = [
  {
    id: "photography",
    icon: "camera",
    title: "Photography Training",
    description: "Learn to shoot confidently: camera control, light, composition and editing for portraits, events and products.",
    skills: ["Camera settings and exposure", "Lighting and composition", "Portrait and event shooting", "Photo editing and delivery"],
    duration: "4 weeks",
    format: "Theory sessions + practical shoots",
  },
  {
    id: "video",
    icon: "video",
    title: "Videography & Video Editing",
    description: "From planning a shot to exporting the final cut: shoot clean footage and edit it into compelling video.",
    skills: ["Shooting and framing video", "Audio basics", "Editing workflow and colour", "Exporting for web and social"],
    duration: "6 weeks",
    format: "Theory sessions + practical projects",
  },
  {
    id: "graphic-design",
    icon: "palette",
    title: "Graphic Design",
    description: "Design flyers, social posts and brand materials that look professional and communicate clearly.",
    skills: ["Design principles and typography", "Colour and layout", "Branding fundamentals", "Print and digital artwork"],
    duration: "4 weeks",
    format: "Guided tutorials + live design tasks",
  },
  {
    id: "storytelling",
    icon: "clapper",
    title: "Visual Storytelling",
    description: "Learn to structure a story in pictures and motion so your message is remembered.",
    skills: ["Story structure", "Shot planning and sequencing", "Directing subjects", "Emotion and pacing"],
    duration: "2 weeks",
    format: "Workshop + short project",
  },
  {
    id: "production",
    icon: "film",
    title: "Media Production Techniques",
    description: "See how a real production runs, from pre-production through to post, and the roles that make it work.",
    skills: ["Pre-production planning", "Crew roles and workflow", "Live event coverage", "Post-production basics"],
    duration: "4 weeks",
    format: "Practical, on-location sessions",
  },
  {
    id: "content",
    icon: "sparkles",
    title: "Content Creation",
    description: "Build a consistent content engine for your business, church or personal brand across social platforms.",
    skills: ["Content planning", "Shooting with a phone or camera", "Editing short-form video", "Posting and growing an audience"],
    duration: "3 weeks",
    format: "Hands-on workshops",
  },
];

/* ───────────── Why choose us ─────────────
 * Written as promises of approach, not invented statistics. */

export const whyChoose = [
  { icon: "layers", title: "Three disciplines, one team", text: "Media, training and technology under one roof, so you deal with one dependable partner." },
  { icon: "hand", title: "Hands-on and practical", text: "We teach what we do. Our work and our training are grounded in real, practical experience." },
  { icon: "shield", title: "Built to last", text: "Careful installation, clean configuration and clear handover so systems keep working." },
  { icon: "message", title: "Easy to reach", text: "Tell us what you need on WhatsApp, by phone or through the form and we respond quickly." },
];

/* ───────────── About ───────────── */

export const about = {
  who: "TimeDrive is a service-based company providing professional media production, media training and technology installation services.",
  background:
    "We help individuals, businesses, organisations and institutions improve their media capabilities, develop creative skills and put reliable technology in place. Whether you need an event captured, a team trained or an office wired, we bring the same standard of care.",
  mission: "To help individuals, businesses and institutions improve their media capabilities, develop creative skills and implement reliable technology solutions.",
  vision: "To be a trusted name for professional media and technology services that people and organisations rely on.",
  values: [
    { title: "Quality", text: "We take pride in finished work that looks and performs as promised." },
    { title: "Reliability", text: "We show up, deliver on time and stand behind our installations." },
    { title: "Skill-building", text: "We share what we know so clients and trainees can grow." },
    { title: "Integrity", text: "Clear communication, honest advice and fair dealing." },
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
    "Individuals interested in media training",
  ],
};

/* ───────────── Portfolio ─────────────
 * PLACEHOLDER: swap titles for real projects and add `image` (path in /public or a
 * Cloudinary URL). Items without an image show a styled placeholder tile.
 */

export const portfolioCategories = [
  "Photography",
  "Videography",
  "Graphic Design",
  "Media Coverage",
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
  featured?: boolean;
};

export const portfolio: PortfolioItem[] = [
  { id: "p1", title: "Corporate Headshots & Team Portraits", category: "Photography", description: "Studio-quality portraits for a growing company.", featured: true },
  { id: "p2", title: "Brand Story Film", category: "Videography", description: "A short promotional film showcasing a business and its people.", featured: true },
  { id: "p3", title: "Conference Event Coverage", category: "Media Coverage", description: "Full photo and video coverage of a two-day conference.", featured: true },
  { id: "p4", title: "Office CCTV Installation", category: "CCTV", description: "Multi-camera CCTV system with remote viewing.", featured: true },
  { id: "p5", title: "Brand Identity & Collateral", category: "Graphic Design", description: "Logo, colour system and printed materials.", featured: true },
  { id: "p6", title: "Office Network & Workstations", category: "Networking & Workstations", description: "Structured network and 20-seat workstation deployment.", featured: true },
  { id: "p7", title: "Product Photography Set", category: "Photography", description: "Clean, consistent product imagery for online sales." },
  { id: "p8", title: "Church Service Livestream & Recording", category: "Media Coverage", description: "Multi-camera coverage and post-production." },
  { id: "p9", title: "Social Media Content Pack", category: "Graphic Design", description: "A month of branded social posts and short videos." },
  { id: "p10", title: "School Campus CCTV", category: "CCTV", description: "Perimeter and corridor camera coverage." },
  { id: "p11", title: "Promo Video for a Product Launch", category: "Videography", description: "Fast-paced promotional video for social and web." },
  { id: "p12", title: "Router & Wi-Fi Setup", category: "Networking & Workstations", description: "Reliable wireless coverage across a multi-room office." },
];

/* ───────────── Testimonials ─────────────
 * PLACEHOLDER: these are sample quotes. Replace with real client feedback. */

export const testimonials = [
  { quote: "The team captured our event beautifully and delivered ahead of schedule. We would hire them again.", name: "Sample Client", role: "Event Organiser" },
  { quote: "Our CCTV and network were set up cleanly and we were shown exactly how to use everything.", name: "Sample Client", role: "Business Owner" },
  { quote: "The training was practical from day one. I left with skills I now use every week.", name: "Sample Client", role: "Media Trainee" },
];
