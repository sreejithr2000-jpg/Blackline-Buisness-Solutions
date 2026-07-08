// Central content source — keeps copy out of components (eases future i18n / Arabic).

export const nav = [
  { href: "#services", label: "Services" },
  { href: "#why", label: "Approach" },
  { href: "#about", label: "About" },
];

export type Service = {
  id: string;
  code: string;
  tag: string;
  title: string;
  sub: string;
  blurb: string;
  caps: string[];
  img: string;
  alt: string;
  enquireLabel: string;
};

export const services: Service[] = [
  {
    id: "technology",
    code: "SVC_01",
    tag: "Technology",
    title: "Enterprise IT & Cybersecurity",
    sub: "Secure the digital",
    blurb:
      "Threat defence, monitoring and the infrastructure businesses can't afford to have go dark.",
    caps: [
      "Cybersecurity & risk assessment",
      "Managed IT & infrastructure",
      "Network & cloud enablement",
      "Security audits & compliance",
    ],
    img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=70",
    alt: "Enterprise server and network infrastructure",
    enquireLabel: "Enquire · IT & Cyber",
  },
  {
    id: "construction",
    code: "SVC_02",
    tag: "Construction",
    title: "Construction Supplies",
    sub: "Build the physical",
    blurb:
      "Materials and site supply sourced through a vetted network and delivered on schedule.",
    caps: [
      "Building materials & aggregates",
      "Site consumables & fixings",
      "MEP & finishing supplies",
      "Project sourcing & delivery",
    ],
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=70",
    alt: "Construction site materials and crew",
    enquireLabel: "Enquire · Construction",
  },
  {
    id: "industrial",
    code: "SVC_03",
    tag: "Industrial",
    title: "Industrial Supplies",
    sub: "Power the operation",
    blurb:
      "Equipment, spares and consumables that keep plants and facilities running.",
    caps: [
      "Industrial equipment & spares",
      "MRO consumables",
      "Safety & PPE",
      "Vendor sourcing & logistics",
    ],
    img: "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1200&q=70",
    alt: "Industrial equipment and machinery",
    enquireLabel: "Enquire · Industrial",
  },
];

export const values = [
  {
    title: "Diversified capability",
    body: "Technology and supply under one roof — fewer vendors, tighter control.",
  },
  {
    title: "Reliability & compliance",
    body: "Documented process and regional compliance in every engagement.",
  },
  {
    title: "Quality assurance",
    body: "Vetted sourcing, verified delivery — checked before it reaches you.",
  },
  {
    title: "Regional reach",
    body: "Networks and presence across the Middle East market.",
  },
];

// Options offered in the enquiry form <select>.
export const serviceOptions = [
  "Enterprise IT & Cybersecurity",
  "Construction Supplies",
  "Industrial Supplies",
];

export const contactEmail = "info@blacklineme.com";
