export interface SeoMetadata {
  title: string;
  description: string;
  canonicalPath?: string;
  ogImage?: string;
  ogType?: string;
  robots?: string;
}

export interface NavLink {
  label: string;
  sectionId: string;
  href?: string;
}

export type FooterLinkItem =
  | { label: string; sectionId: string; href?: never }
  | { label: string; href: string; sectionId?: never };

export const siteConfig = {
  name: "ValuStrat",
  baseUrl: "https://valustrat.com",
  logoPath: "/ValuStratlogo.png",
  defaultOgImage: "/ValuStratlogo.png",
  contactEmail: "contact@valustrat.com",
  careersEmail: "careers@valustrat.com",
} as const;

export const primaryNavLinks: NavLink[] = [
  { label: "Home", sectionId: "home" },
  { label: "Expertise", sectionId: "expertise", href: "/expertise" },
  { label: "Sectors", sectionId: "sectors", href: "/sectors" },
  { label: "Services", sectionId: "services", href: "/services" },
  { label: "Team", sectionId: "team", href: "/team" },
  { label: "About Us", sectionId: "about", href: "/about" },
];

export const footerLinkGroups: Record<string, FooterLinkItem[]> = {
  Solutions: [
    { label: "AI Infrastructure", sectionId: "expertise" },
    { label: "MLOps Pipelines", sectionId: "expertise" },
    { label: "Generative Systems", sectionId: "expertise" },
    { label: "Cloud Scalability", sectionId: "capabilities" },
    { label: "Agentic Workflows", sectionId: "capabilities" },
  ],
  Platforms: [
    { label: "FloTorch Node", sectionId: "flotorch" },
    { label: "Case Studies", sectionId: "case-studies" },
    { label: "Our Clients", sectionId: "clients" },
    { label: "Testimonials", sectionId: "testimonials" },
  ],
  Connect: [
    { label: "About Our Team", href: "/about" },
    { label: "Global Careers", href: `mailto:${siteConfig.careersEmail}` },
    { label: "Our Services", sectionId: "services" },
    { label: "Contact Us", sectionId: "contact" },
  ],
};

export const pageMetadata = {
  home: {
    title: "Home",
    description:
      "Partner with ValuStrat to implement AI architectures built on disciplined engineering, robust data foundations, and secure operational practices.",
    canonicalPath: "/",
  },
  expertise: {
    title: "Expertise",
    description:
      "Explore ValuStrat's expertise in production AI platforms, applied machine learning, MLOps, and enterprise AI infrastructure.",
    canonicalPath: "/expertise",
  },
  sectors: {
    title: "Sectors",
    description:
      "See how ValuStrat designs AI solutions for healthcare, finance, retail, manufacturing, logistics, education, and other enterprise sectors.",
    canonicalPath: "/sectors",
  },
  services: {
    title: "Services",
    description:
      "Discover ValuStrat's broader engineering services spanning cloud consulting, data engineering, web and mobile development, QA, Salesforce, and ServiceNow.",
    canonicalPath: "/services",
  },
  team: {
    title: "Team",
    description:
      "Meet the engineers, architects, and AI leaders behind ValuStrat's enterprise delivery practice.",
    canonicalPath: "/team",
  },
  about: {
    title: "About",
    description:
      "Learn about ValuStrat's mission, operating principles, and approach to building dependable enterprise AI systems.",
    canonicalPath: "/about",
  },
  contact: {
    title: "Contact",
    description:
      "Get in touch with ValuStrat to discuss your AI, cloud, data, or product engineering initiative.",
    canonicalPath: "/contact",
  },
  notFound: {
    title: "Page Not Found",
    description:
      "The page you requested could not be found on ValuStrat.",
    robots: "noindex, nofollow",
  },
} satisfies Record<string, SeoMetadata>;
