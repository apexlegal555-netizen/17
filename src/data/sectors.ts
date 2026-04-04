import type { LucideIcon } from "lucide-react";
import {
  Building2,
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  ShoppingCart,
  Truck,
  Zap,
} from "lucide-react";

export interface SectorItem {
  icon: LucideIcon;
  title: string;
  desc: string;
  tags: string[];
  color: string;
}

export const sectors: SectorItem[] = [
  {
    icon: HeartPulse,
    title: "Healthcare & Life Sciences",
    desc: "AI-powered diagnostics, clinical trial optimization, and patient outcome prediction at scale.",
    tags: ["Predictive Analytics", "Medical Imaging AI", "Drug Discovery"],
    color: "from-rose-500 to-pink-400",
  },
  {
    icon: Landmark,
    title: "Financial Services",
    desc: "Fraud detection, risk modeling, and intelligent automation for banks and fintech platforms.",
    tags: ["Fraud Detection", "Credit Scoring", "Algorithmic Trading"],
    color: "from-blue-500 to-cyan-400",
  },
  {
    icon: ShoppingCart,
    title: "Retail & E-Commerce",
    desc: "Personalization engines, demand forecasting, and supply chain intelligence for modern retail.",
    tags: ["Recommendation Systems", "Demand Forecasting", "Visual Search"],
    color: "from-orange-500 to-amber-400",
  },
  {
    icon: Factory,
    title: "Manufacturing & Industry",
    desc: "Predictive maintenance, quality control vision systems, and production optimization.",
    tags: ["Predictive Maintenance", "Computer Vision QC", "Digital Twin"],
    color: "from-slate-500 to-slate-400",
  },
  {
    icon: Building2,
    title: "Real Estate & PropTech",
    desc: "Automated valuation models, market intelligence, and tenant experience platforms.",
    tags: ["AVM Models", "Market Intelligence", "Smart Buildings"],
    color: "from-emerald-500 to-teal-400",
  },
  {
    icon: Truck,
    title: "Logistics & Supply Chain",
    desc: "Route optimization, inventory intelligence, and last-mile delivery AI.",
    tags: ["Route Optimization", "Inventory AI", "Demand Sensing"],
    color: "from-violet-500 to-purple-400",
  },
  {
    icon: GraduationCap,
    title: "Education & EdTech",
    desc: "Adaptive learning systems, student performance prediction, and content personalization.",
    tags: ["Adaptive Learning", "Performance Analytics", "Content AI"],
    color: "from-indigo-500 to-blue-400",
  },
  {
    icon: Zap,
    title: "Energy & Utilities",
    desc: "Grid optimization, renewable energy forecasting, and predictive asset management.",
    tags: ["Grid Optimization", "Energy Forecasting", "Asset Management"],
    color: "from-yellow-500 to-orange-400",
  },
];
