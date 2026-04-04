import {
  Database,
  Cloud,
  Smartphone,
  ShieldCheck,
  Workflow,
  Settings,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface ServiceItem {
  icon: LucideIcon;
  title: string;
  tagline: string;
  points: string[];
  color: string;
}

/**
 * Shared services data — used on both the home page (ServicesSection)
 * and the dedicated /services page.
 */
export const services: ServiceItem[] = [
  {
    icon: Database,
    title: "Data Engineering",
    tagline: "Turn raw data into strategic assets.",
    points: [
      "Scalable data pipelines and analytics platforms",
      "Real-time streaming and batch processing",
      "Data lake and warehouse architecture",
      "Actionable insights for better decisions",
    ],
    color: "from-blue-500 to-cyan-400",
  },
  {
    icon: Cloud,
    title: "Cloud Consulting",
    tagline: "Modernize infrastructure with confidence.",
    points: [
      "Cloud-native migration and modernization",
      "Multi-cloud and hybrid architecture design",
      "Cost optimization and FinOps practices",
      "Improved scalability, security, and performance",
    ],
    color: "from-purple-500 to-indigo-400",
  },
  {
    icon: Smartphone,
    title: "Web & Mobile Development",
    tagline: "High-performing products, end to end.",
    points: [
      "Modern web applications with React and Next.js",
      "Cross-platform mobile apps (iOS & Android)",
      "Performance-first architecture and delivery",
      "Smooth, accessible user experiences",
    ],
    color: "from-orange-500 to-amber-400",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    tagline: "Ship with confidence, every time.",
    points: [
      "Comprehensive automated test suites",
      "Performance, load, and security testing",
      "CI/CD pipeline integration",
      "Reduced errors and faster delivery cycles",
    ],
    color: "from-emerald-500 to-teal-400",
  },
  {
    icon: Workflow,
    title: "Salesforce Consulting",
    tagline: "Maximize your CRM investment.",
    points: [
      "Expert Salesforce implementation and setup",
      "Custom workflow and automation design",
      "Sales Cloud, Service Cloud, and Marketing Cloud",
      "Ongoing optimization and support",
    ],
    color: "from-rose-500 to-pink-400",
  },
  {
    icon: Settings,
    title: "ServiceNow Solutions",
    tagline: "Streamline enterprise operations.",
    points: [
      "ITSM, ITOM, and HRSD implementation",
      "Custom app development on the Now Platform",
      "Workflow automation and process optimization",
      "Integration with existing enterprise systems",
    ],
    color: "from-violet-500 to-purple-400",
  },
];
