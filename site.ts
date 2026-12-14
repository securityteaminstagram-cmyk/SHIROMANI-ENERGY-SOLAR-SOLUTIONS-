import type { IconName } from "@/components/Icons";

/**
 * Central site configuration for SHIROMANI ENERGY.
 * All phone / WhatsApp / map links live here so they stay consistent everywhere.
 */

export const CONTACT = {
  brand: "SHIROMANI ENERGY",
  tagline: "Powering a Brighter Future with Solar Energy",

  // WhatsApp
  whatsappNumber: "916398896013",
  whatsappDisplay: "+91 63988 96013",
  whatsappUrl: "https://wa.me/916398896013",

  // Phone numbers — both clickable through tel: links
  primaryPhoneDisplay: "+91 63988 96013",
  primaryPhoneUrl: "tel:+916398896013",
  secondaryPhoneDisplay: "+91 96501 82010",
  secondaryPhoneUrl: "tel:+919650182010",

  // Business email — clickable through a mailto: link
  email: "shiromanienergy@gmail.com",
  emailUrl: "mailto:shiromanienergy@gmail.com",

  // Social profiles
  instagramUrl: "https://www.instagram.com/shiromanienergy?bqrl=N3M2cTN0MGdydDhz",
  facebookUrl: "https://www.facebook.com/share/1CjF5axpP3/",

  mapsUrl: "https://goo.gl/maps/Z6vwQBdwu2oJ6CacA",
  hours: "Mon – Sat · 9:00 AM to 7:00 PM",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Calculator", href: "#calculator" },
  { label: "Projects", href: "#projects" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

/* ------------------------------------------------------------------ */
/*  Image assets — royalty-free photography (Pexels)                   */
/* ------------------------------------------------------------------ */

const px = (id: number, w = 1200, h = 800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

export const IMAGES = {
  hero: px(12243093, 1920, 1200),
  heroSecondary: px(16427010, 900, 1100),
  about: px(9875418, 1100, 1300),
  aboutSecondary: px(38171120, 700, 700),
  cta: px(35105464, 1920, 900),
  calculator: px(14384696, 1200, 900),
  mapBand: px(9893727, 1000, 420),
} as const;

/* ------------------------------------------------------------------ */
/*  Services                                                           */
/* ------------------------------------------------------------------ */

export type Service = {
  id: string;
  title: string;
  blurb: string;
  points: string[];
  icon: IconName;
  image: string;
};

export const SERVICES: Service[] = [
  {
    id: "residential",
    title: "Residential Solar Installation",
    blurb:
      "Rooftop solar systems engineered for homes — lower your electricity bills and gain energy independence with a clean, quiet, long-lasting power source.",
    points: ["Custom roof design", "Net-metering support", "Subsidy guidance"],
    icon: "home",
    image: px(12243093, 900, 700),
  },
  {
    id: "commercial",
    title: "Commercial Solar Installation",
    blurb:
      "Cut operating costs for offices, retail spaces and institutions with high-efficiency commercial solar arrays that reduce peak-hour demand charges.",
    points: ["Demand charge reduction", "Fast ROI", "Minimal downtime"],
    icon: "building",
    image: px(9799994, 900, 700),
  },
  {
    id: "industrial",
    title: "Industrial Solar Solutions",
    blurb:
      "Megawatt-scale solar plants for factories and industrial estates, designed for heavy daytime loads, reliability and long-term energy security.",
    points: ["Large-scale arrays", "Load analysis", "High yield design"],
    icon: "factory",
    image: px(29923348, 900, 700),
  },
  {
    id: "on-grid",
    title: "On-Grid Solar Systems",
    blurb:
      "Grid-connected systems that let you offset consumption through net metering. The most cost-effective option where grid power is reliable.",
    points: ["Net metering", "Lowest cost per kW", "No battery needed"],
    icon: "grid",
    image: px(35501734, 900, 700),
  },
  {
    id: "off-grid",
    title: "Off-Grid Solar Systems",
    blurb:
      "Fully independent power with battery storage for remote sites and areas with unreliable grid supply. Reliable electricity, anywhere.",
    points: ["Battery backup", "Remote locations", "Energy independence"],
    icon: "battery",
    image: px(17842832, 900, 700),
  },
  {
    id: "hybrid",
    title: "Hybrid Solar Systems",
    blurb:
      "Combine the best of both worlds — grid connection with battery backup. Keep essential loads running during outages while exporting surplus power.",
    points: ["Backup + export", "Smart control", "Future-ready"],
    icon: "hybrid",
    image: px(27928762, 900, 700),
  },
  {
    id: "maintenance",
    title: "Solar Panel Maintenance",
    blurb:
      "Scheduled cleaning, inspection and performance audits that keep your system generating at peak efficiency for its entire lifespan.",
    points: ["Performance audits", "Panel cleaning", "Fault detection"],
    icon: "maintenance",
    image: px(6961110, 900, 700),
  },
  {
    id: "inverter",
    title: "Solar Inverter & Battery Solutions",
    blurb:
      "Supply, installation and servicing of inverters and batteries matched precisely to your system for maximum uptime and efficiency.",
    points: ["Inverter servicing", "Battery sizing", "Genuine spares"],
    icon: "inverter",
    image: px(38171183, 900, 700),
  },
  {
    id: "epc",
    title: "Solar EPC Services",
    blurb:
      "End-to-end Engineering, Procurement and Construction — from feasibility and design through procurement, installation and commissioning.",
    points: ["Turnkey delivery", "Engineering design", "Commissioning"],
    icon: "epc",
    image: px(35425765, 900, 700),
  },
];

/* ------------------------------------------------------------------ */
/*  Why choose us                                                      */
/* ------------------------------------------------------------------ */

export const BENEFITS = [
  {
    icon: "shield",
    title: "Quality Solar Products",
    text: "We work with reputed, high-efficiency modules and quality components selected for performance and long life.",
  },
  {
    icon: "wrench",
    title: "Professional Installation",
    text: "Trained installation teams follow structured safety and quality processes on every project.",
  },
  {
    icon: "sliders",
    title: "Customized Solar Solutions",
    text: "Every site is different. We size and design each system around your actual consumption and roof space.",
  },
  {
    icon: "support",
    title: "Reliable Customer Support",
    text: "Responsive after-sales support to keep your system generating — we stay reachable after commissioning.",
  },
  {
    icon: "chart",
    title: "Energy Cost Savings",
    text: "Reduce or stabilise your electricity costs and protect your budget from rising grid tariffs.",
  },
  {
    icon: "leaf",
    title: "Sustainable Energy Solutions",
    text: "Lower your carbon footprint with clean generation that contributes to a more sustainable future.",
  },
] as const;

/* ------------------------------------------------------------------ */
/*  Projects (sample / demo content)                                   */
/* ------------------------------------------------------------------ */

export type Project = {
  id: number;
  title: string;
  category: "Residential" | "Commercial" | "Industrial";
  location: string;
  size: string;
  type: string;
  image: string;
};

/**
 * NOTE: These are illustrative sample projects used as placeholder content.
 * They are NOT verified completed installations. Replace with real project
 * details before publishing to customers.
 */
export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Rooftop Solar for a Family Home",
    category: "Residential",
    location: "Sample location",
    size: "5 kW",
    type: "On-Grid",
    image: px(12243093, 1000, 750),
  },
  {
    id: 2,
    title: "Independent Villa Solar Array",
    category: "Residential",
    location: "Sample location",
    size: "8 kW",
    type: "Hybrid",
    image: px(38021376, 1000, 750),
  },
  {
    id: 3,
    title: "Modern Home Rooftop System",
    category: "Residential",
    location: "Sample location",
    size: "6 kW",
    type: "On-Grid",
    image: px(16427010, 1000, 750),
  },
  {
    id: 4,
    title: "Commercial Rooftop Installation",
    category: "Commercial",
    location: "Sample location",
    size: "40 kW",
    type: "On-Grid",
    image: px(9799994, 1000, 750),
  },
  {
    id: 5,
    title: "Office Complex Solar Roof",
    category: "Commercial",
    location: "Sample location",
    size: "75 kW",
    type: "On-Grid",
    image: px(35454190, 1000, 750),
  },
  {
    id: 6,
    title: "Retail Building Energy Upgrade",
    category: "Commercial",
    location: "Sample location",
    size: "30 kW",
    type: "Hybrid",
    image: px(5819949, 1000, 750),
  },
  {
    id: 7,
    title: "Factory Rooftop Solar Plant",
    category: "Industrial",
    location: "Sample location",
    size: "500 kW",
    type: "On-Grid",
    image: px(29923348, 1000, 750),
  },
  {
    id: 8,
    title: "Industrial Estate Solar Roof",
    category: "Industrial",
    location: "Sample location",
    size: "1.2 MW",
    type: "On-Grid",
    image: px(35454187, 1000, 750),
  },
  {
    id: 9,
    title: "Utility-Scale Solar Farm",
    category: "Industrial",
    location: "Sample location",
    size: "2 MW",
    type: "Ground-Mount",
    image: px(38126748, 1000, 750),
  },
];

export const PROJECT_CATEGORIES = ["All", "Residential", "Commercial", "Industrial"] as const;

/* ------------------------------------------------------------------ */
/*  Process steps                                                      */
/* ------------------------------------------------------------------ */

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Free Consultation",
    text: "Share your electricity bills and goals. We discuss options, savings and the right system type for you.",
  },
  {
    step: "02",
    title: "Site Assessment",
    text: "Our team inspects your roof, shading, structure and electrical load to plan an accurate installation.",
  },
  {
    step: "03",
    title: "Customized Solar Design",
    text: "We prepare a tailored system design and a clear quote with expected generation and savings.",
  },
  {
    step: "04",
    title: "Installation",
    text: "Professional installation of modules, inverters and safety systems by trained field engineers.",
  },
  {
    step: "05",
    title: "System Activation",
    text: "Testing, commissioning and net-metering coordination so your system starts generating safely.",
  },
  {
    step: "06",
    title: "After-Sales Support",
    text: "Monitoring, maintenance and responsive support to keep your system performing for years.",
  },
] as const;

/* ------------------------------------------------------------------ */
/*  FAQ                                                                */
/* ------------------------------------------------------------------ */

export const FAQS = [
  {
    q: "How much does a solar installation cost?",
    a: "Cost depends on system size, type (on-grid, off-grid or hybrid), equipment quality and the complexity of your site. As a broad guide, a typical residential on-grid system is quoted on a per-kilowatt basis. We provide a detailed, itemised quotation after a free site assessment so you know exactly what you are paying for.",
  },
  {
    q: "What is the difference between on-grid and off-grid solar?",
    a: "An on-grid system is connected to the utility grid and uses net metering to offset your consumption — it is the most affordable option when grid power is reliable. An off-grid system runs independently with battery storage, so it is ideal for remote locations or areas with frequent outages, but it costs more because of the batteries.",
  },
  {
    q: "What is a hybrid solar system?",
    a: "A hybrid system combines a grid connection with battery backup. It can export surplus power to the grid and also keep your essential loads running during a power cut. It offers more flexibility and resilience, at a higher cost than a simple on-grid system.",
  },
  {
    q: "How do I maintain my solar panels?",
    a: "Solar systems need very little maintenance. Regular cleaning to remove dust and debris, periodic visual inspections, and occasional performance checks are usually enough. We offer scheduled maintenance and performance audits to keep generation at its best.",
  },
  {
    q: "What warranty do solar panels and inverters come with?",
    a: "Warranty terms are set by the product manufacturers and vary by brand and model. Solar panels typically carry a long performance warranty, while inverters have their own warranty period. We share the exact manufacturer warranty documentation for every product we install.",
  },
  {
    q: "Will solar actually reduce my electricity bill?",
    a: "Yes — a correctly sized system offsets a significant share of your consumption, which lowers your bill. Actual savings depend on your consumption pattern, roof orientation, shading and local tariffs. Our calculator gives you an indicative estimate; a site assessment gives you an accurate figure.",
  },
  {
    q: "Am I eligible for a government subsidy?",
    a: "Subsidy eligibility depends on current government policy, your consumer category and the type of installation. Rules can change, so we recommend confirming the latest scheme details with us or your local electricity provider. We guide you through the documentation process for applicable schemes.",
  },
] as const;

/* ------------------------------------------------------------------ */
/*  Calculator assumptions                                             */
/* ------------------------------------------------------------------ */

export const CALC = {
  /** Units (kWh) generated per kW per month under good Indian conditions */
  unitsPerKwMonth: 120,
  /** Approximate installed cost per kW (INR) — indicative only */
  costPerKw: 60000,
  /** Default inputs */
  defaults: {
    bill: 3500,
    rate: 7,
    size: 5,
  },
  limits: {
    bill: { min: 500, max: 50000, step: 100 },
    rate: { min: 3, max: 12, step: 0.5 },
    size: { min: 1, max: 100, step: 1 },
  },
} as const;
