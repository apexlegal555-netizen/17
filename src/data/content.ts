import { 
  Brain, 
  Sparkles, 
  Server, 
  ShieldCheck, 
  Zap, 
  Cpu
} from "lucide-react";

export const heroContent = {
  badge: "Trusted AI Delivery",
  title: "Effortless growth journeys with",
  titleHighlight: "ValuStrat",
  description:
    "Board with ease, land with confidence. We simplify complex decisions so you can stay focused on what matters.",
  cta: "JOIN US NOW",
  secondaryCta: "Explore our expertise",
  supportingPoints: ["Board with ease", "Land with confidence", "Focused outcomes"],
  stats: [
    { icon: ShieldCheck, label: "Reliability", value: "99.9% platform uptime", color: "primary" },
    { icon: Zap, label: "Latency", value: "<50ms model inference", color: "accent" },
    { icon: Cpu, label: "Scale", value: "Global autoscaling", color: "blue" }
  ]
};

export const capabilitiesData = [
  {
    icon: Brain,
    number: "01",
    title: "Discovery Phase",
    description: "Strategy Discovery",
    points: [
      "Consultation",
      "Analysis",
      "Assessment",
    ],
    color: "hsl(var(--primary))",
  },
  {
    icon: Sparkles,
    number: "02",
    title: "Planning Phase",
    description: "Tailored Expert Planning",
    points: [
      "Strategy",
      "Compliance",
      "Execution",
    ],
    color: "hsl(var(--accent))",
  },
  {
    icon: Server,
    number: "03",
    title: "Execution Phase",
    description: "Execute & Guide",
    points: [
      "Tracking",
      "Risk Management",
      "Optimization",
    ],
    color: "hsl(var(--primary))",
  }
];

