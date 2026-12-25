// ---------------------------------------------------------------------------
// Optexia Consulting Group — central content model
// Content sourced from the Genesis experimental site; brand = Optexia.
// Edit copy here and every page / menu updates automatically.
// ---------------------------------------------------------------------------

export type MenuItem = {
  title: string;
  blurb: string;
  href: string;
};

export const company = {
  name: "Optexia Consulting Group",
  short: "Optexia",
  tagline: "Optimizing Operations, Delivering Excellence.",
  promise: "Together we accelerate success.",
  description:
    "Optexia Consulting Group partners with visionary leaders to solve their most critical operational challenges — combining deep operator experience with hands-on delivery to unlock lasting value.",
  email: "info@optexia.com",
  phone: "+1 (416) 317-1180",
  address: "12-6433 Charing Drive, Mississauga, ON, Canada, L5N 1L6",
  hours: "Monday–Friday, 9:00 AM – 6:00 PM EST",
};

// --- Primary navigation -----------------------------------------------------

export const capabilities: MenuItem[] = [
  { title: "Packaging Services", blurb: "Design, development, and innovation", href: "/capabilities/packaging" },
  { title: "Supply Chain Management", blurb: "End-to-end optimization", href: "/capabilities/supply-chain" },
  { title: "Project Management", blurb: "Enterprise delivery excellence", href: "/capabilities/project-management" },
  { title: "IT Services", blurb: "Technology and digital transformation", href: "/capabilities/it-services" },
  { title: "Asset Management", blurb: "Strategic asset optimization", href: "/capabilities/asset-management" },
  { title: "Restaurant Management", blurb: "Operations and hospitality excellence", href: "/capabilities/restaurant-management" },
  { title: "Human Capital", blurb: "Workforce strategy and development", href: "/capabilities/human-capital" },
  { title: "Sustainability", blurb: "ESG strategy and implementation", href: "/capabilities/sustainability" },
];

export const industries: MenuItem[] = [
  { title: "Food & Beverages", blurb: "Packaging and supply chain solutions", href: "/industries/food-beverage" },
  { title: "Pharmaceuticals & Life Sciences", blurb: "Quality and compliance excellence", href: "/industries/pharma" },
  { title: "Consumer Packaged Goods", blurb: "End-to-end optimization", href: "/industries/cpg" },
  { title: "Retail & E-Commerce", blurb: "Digital supply chain transformation", href: "/industries/retail" },
  { title: "Hospitality & Food Service", blurb: "Restaurant and operations management", href: "/industries/hospitality" },
  { title: "Information Technology", blurb: "Digital solutions and IT services", href: "/industries/it" },
  { title: "Others", blurb: "Cross-industry advisory and solutions", href: "/industries/others" },
];

export type NavLink = {
  label: string;
  href: string;
  mega?: "industries" | "capabilities";
  dropdown?: boolean;
};

export const mainNav: NavLink[] = [
  { label: "Industries", href: "/industries", mega: "industries" },
  { label: "Capabilities", href: "/capabilities", mega: "capabilities" },
  { label: "Company", href: "/about", dropdown: true },
];

export const companyNav = [
  { label: "About Optexia", href: "/about" },
  { label: "Our experts", href: "/about#experts" },
  { label: "Our insights", href: "/insights" },
  { label: "Locations", href: "/contact#locations" },
  { label: "Careers", href: "/about#careers" },
];

export const utilityNav = [
  { label: "Careers", href: "/about#careers" },
  { label: "Locations", href: "/contact#locations" },
  { label: "Contact", href: "/contact" },
];

// --- Home: proof + narrative ------------------------------------------------

export const clientLogos = [
  "NORTHWIND",
  "Meridian",
  "VANTA FOODS",
  "Helios",
  "ATLAS CPG",
  "Brightline",
];

export const stats = [
  { value: "$2.5B+", label: "Value created" },
  { value: "500+", label: "Projects delivered" },
  { value: "95%", label: "Client satisfaction" },
  { value: "25+", label: "Years of expertise" },
];

// Testimonials — EXAMPLE placeholders (open-source portraits). Replace with real quotes.
export const testimonials = [
  {
    quote:
      "They feel like an extension of our own operations team — senior, hands-on, and accountable for the result.",
    name: "Sarah Mitchell",
    role: "VP, Supply Chain · Global CPG brand",
    image: "/testimonials/person-1.jpg",
  },
  {
    quote:
      "Optexia took real cost out of our packaging in weeks, not quarters — without compromising the shelf.",
    name: "David Okafor",
    role: "Director of Packaging · Food & Beverage",
    image: "/testimonials/person-2.jpg",
  },
  {
    quote:
      "The only consultants who stayed until the change actually shipped. That made all the difference.",
    name: "Priya Shah",
    role: "Chief Operating Officer · Retail",
    image: "/testimonials/person-3.jpg",
  },
  {
    quote:
      "Six weeks in, they'd already found savings the last firm spent a year looking for.",
    name: "Marcus Bellweather",
    role: "CFO · Industrials",
    image: "/testimonials/person-4.jpg",
  },
  {
    quote:
      "They sat on our factory floor at 6am. You can't fake that kind of operator instinct.",
    name: "Elena Vasquez",
    role: "Plant Director · Pharmaceuticals",
    image: "/testimonials/person-5.jpg",
  },
  {
    quote:
      "Pragmatic, senior, and refreshingly honest about what wouldn't work. Rare in this business.",
    name: "Thomas Reed",
    role: "Head of Procurement · Retail & E-Commerce",
    image: "/testimonials/person-6.jpg",
  },
];

// Alliance / technology partners — EXAMPLE placeholders. Replace with real partners.
export const partners = [
  "Northpeak",
  "Vantage",
  "Helix Systems",
  "Meridian",
  "Atlas Labs",
  "Brightline",
];

// What makes Optexia different
export const differentiators = [
  {
    title: "Operators, not theorists",
    body: "Our partners have run the supply chains, built the packaging lines, and operated the restaurants. We have actually done the work we advise on.",
  },
  {
    title: "Speed to value",
    body: "We move fast and focus on the changes that pay back soonest — results in weeks, not binders of recommendations for next year.",
  },
  {
    title: "End-to-end accountability",
    body: "We stay through implementation and own the outcome with you. Advice is only as good as the results it produces.",
  },
  {
    title: "Senior talent, right-sized",
    body: "You get seasoned operators on the ground — not a pyramid of juniors. Small, senior teams sized to the problem.",
  },
];

// Four-phase methodology
export const approach = [
  { step: "01", title: "Discover", body: "Rapid assessments and stakeholder interviews to find the real problem and the value hiding in your operations." },
  { step: "02", title: "Design", body: "Tailored solutions with a clear ROI roadmap, owners, and milestones your teams believe in." },
  { step: "03", title: "Deliver", body: "Hands-on implementation alongside your people — we roll up our sleeves and ship the change." },
  { step: "04", title: "Sustain", body: "Knowledge transfer and capability building so the gains stick long after we leave." },
];

export type Insight = {
  title: string;
  slug: string;
  category: string;
  meta: string;
  excerpt: string;
  image: string;
  href: string;
};

export const insights: Insight[] = [
  {
    title: "The future of supply chain resilience",
    slug: "supply-chain-resilience",
    category: "Supply Chain",
    meta: "Report · 2025",
    excerpt:
      "How leading companies are building agile, risk-resistant supply networks that deliver competitive advantage.",
    image: "/insights/insight-1.jpg",
    href: "/insights/supply-chain-resilience",
  },
  {
    title: "Sustainable packaging innovation",
    slug: "sustainable-packaging",
    category: "Packaging",
    meta: "Insight · 2025",
    excerpt:
      "Achieving 30% cost reduction while meeting ESG goals through circular design and biodegradable materials.",
    image: "/insights/insight-2.jpg",
    href: "/insights/sustainable-packaging",
  },
  {
    title: "AI-powered quality assurance",
    slug: "ai-quality-assurance",
    category: "Digital Transformation",
    meta: "Article · 2025",
    excerpt:
      "Computer vision and machine learning are revolutionizing packaging quality control with 47% defect reduction.",
    image: "/insights/insight-3.jpg",
    href: "/insights/ai-quality-assurance",
  },
  {
    title: "Strategic sourcing excellence",
    slug: "strategic-sourcing",
    category: "Strategic Sourcing",
    meta: "Case study · 2024",
    excerpt:
      "Category management and supplier optimization delivering 15-30% procurement savings for global enterprises.",
    image: "/insights/insight-4.jpg",
    href: "/insights/strategic-sourcing",
  },
  {
    title: "Profitability in food service",
    slug: "food-service-profitability",
    category: "Restaurant Management",
    meta: "Insight · 2024",
    excerpt:
      "Menu engineering and labor optimization strategies that lift restaurant margins in a challenging market.",
    image: "/insights/insight-5.jpg",
    href: "/insights/food-service-profitability",
  },
  {
    title: "The path to circular operations",
    slug: "circular-operations",
    category: "Sustainability",
    meta: "Report · 2024",
    excerpt:
      "Practical steps for embedding circular economy principles across packaging, sourcing, and supply chains.",
    image: "/insights/insight-6.jpg",
    href: "/insights/circular-operations",
  },
];

export type Partner = {
  name: string;
  initials: string;
  role: string;
  focus: string;
  bio: string;
};

export const leadership: Partner[] = [
  {
    name: "Bibhu Mohapatra",
    initials: "BM",
    role: "Managing Partner",
    focus: "Supply Chain & Strategic Sourcing",
    bio: "MBA, Schulich School of Business. Bibhu brings 20 years of C-suite experience across CPG, IT, and high-growth startups, leading supply chain and strategic sourcing for multinational corporations. He has built procurement organizations from the ground up and delivered sourcing programs that transformed cost structures at scale. At Optexia, he sets the firm's strategic direction and leads major client transformations.",
  },
  {
    name: "Khubno Pathan",
    initials: "KP",
    role: "Partner",
    focus: "Project & Program Management",
    bio: "A 20-year project management veteran, Khubno serves as a C-suite executive with a major Canadian energy company. He has directed complex, capital-intensive programs from inception through delivery — on time and on budget. He leads Optexia's project management practice, bringing enterprise-grade governance and delivery discipline to every engagement.",
  },
  {
    name: "Vikas Singh",
    initials: "VS",
    role: "Partner",
    focus: "Supply Chain & Strategic Sourcing",
    bio: "Master's in Supply Chain Management, Schulich School of Business. With 14 years across packaging development, supply chain, and strategic sourcing, Vikas has helped global brands cut costs, de-risk supplier networks, and accelerate speed to market. He co-leads our supply chain and sourcing practice with a focus on resilient, data-driven operations.",
  },
  {
    name: "Supriya Singh",
    initials: "SS",
    role: "Partner",
    focus: "Packaging & Quality",
    bio: "Master's in Packaging Technology. Supriya has spent 14 years in packaging development, packaging design, and quality assurance and control across printing & packaging, pharmaceutical, dairy, and automotive industries. Her cross-industry expertise ensures packaging that performs — protecting products, meeting strict regulatory standards, and elevating brands on shelf.",
  },
  {
    name: "Ankit Singh",
    initials: "AS",
    role: "Partner",
    focus: "Technology & AI",
    bio: "A software engineer with 10 years of experience, Ankit specializes in secure payment encryption, enterprise software development, and AI-driven automation. He leads Optexia's IT services practice, helping clients modernize legacy systems, safeguard transactions, and unlock efficiency through intelligent automation.",
  },
  {
    name: "Bobby Bandhohal",
    initials: "BB",
    role: "Partner",
    focus: "Hospitality & Restaurant Management",
    bio: "Bobby has owned and operated multiple successful restaurants under leading franchise brands over the past decade. He knows food service profitability from the inside — operations, labor, menu engineering, and guest experience. He leads our restaurant and hospitality practice with a hands-on owner's perspective that consultants rarely offer.",
  },
];

// CTA labels drawn from the Genesis site
export const ctas = {
  primary: "Work With Us",
  secondary: "Explore Capabilities",
  getStarted: "Get Started",
};
