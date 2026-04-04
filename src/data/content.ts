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
  title: "Build Secure, Scalable",
  titleHighlight: "AI Systems",
  description:
    "Design, deploy, and optimize production AI with disciplined engineering, resilient data pipelines, and enterprise-grade governance.",
  cta: "BOOK AN AI STRATEGY CALL",
  secondaryCta: "Explore our expertise",
  supportingPoints: ["Secure by design", "MLOps-ready delivery", "Measured business impact"],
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
    title: "AI and Machine Learning",
    description: "Intelligent systems that evolve with your business needs.",
    points: [
      "Predictive analytics for optimization",
      "Smarter decision-making through patterns",
      "Risk reduction and outcome improvement",
    ],
    color: "hsl(var(--primary))",
  },
  {
    icon: Sparkles,
    number: "02",
    title: "Generative AI",
    description: "Harness the power of LLMs for your internal data.",
    points: [
      "Precise RAG (Retrieval) systems",
      "Automated reports and summaries",
      "Custom internal AI applications",
    ],
    color: "hsl(var(--accent))",
  },
  {
    icon: Server,
    number: "03",
    title: "Ops & Infrastructure",
    description: "Scaling your AI from prototype to production.",
    points: [
      "Reliable large-scale deployments",
      "Continuous performance tracking",
      "Secure, compliant cloud architecture",
    ],
    color: "hsl(var(--primary))",
  }
];

