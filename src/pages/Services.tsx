import { motion } from "framer-motion";
import { fadeIn, stagger } from "@/lib/animations";
import { Wrench } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import ParallaxSection from "@/components/shared/ParallaxSection";
import { pageMetadata } from "@/data/site";
import { useSEO } from "@/hooks/useSEO";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const stats = [
  { value: "30+", label: "Service Categories" },
  { value: "500+", label: "Completed Projects" },
  { value: "98%", label: "Client Satisfaction" },
];

const servicesWithDetails: Record<string, string[]> = {
  "ERP": [
    "Financial Management",
    "Supply Chain Management (SCM)",
    "Human Resource Management (HRM/HCM)",
    "Customer Relationship Management (CRM)",
    "Procurement",
    "Inventory Management",
    "Warehouse Management (WMS)",
    "Manufacturing/Production",
    "Order Management",
  ],
  "CRM": [
    "Contact Management",
    "Lead Management",
    "Pipeline Management",
    "Sales Force Automation (SFA)",
    "Sales Forecasting",
  ],
  "IoT": [
    "Device & Infrastructure Services",
    "Security & Governance Services",
    "Operational Analytics (The \"Brain\")",
    "Integrated Business Services",
    "Professional & Managed Services",
  ],
  "AI": [
    "Core Machine Learning (The \"Builder\" Layer)",
    "Natural Language & Conversational AI",
    "Computer Vision & Document AI",
    "Generative AI & Knowledge",
    "Applied Business Services",
    "Responsible AI & Governance",
  ],
  "ML": [
    "IBM Watson Studio",
    "Vertex AI (Google Cloud)",
    "Azure Machine Learning (Microsoft)",
    "IBM Watson Studio",
  ],
  "Web Development": [
    "Core Development Services",
    "Platform-Specific Solutions",
    "Specialized Application Development",
    "Design & User Experience (UX)",
    "Infrastructure, Maintenance & Support",
    "Optimization & Integration",
  ],
  "Cyber Security": [
    "Assessment & Offensive Security (Red Teaming)",
    "Managed Security Services (Blue Teaming)",
    "Network & Infrastructure Security",
    "Data & Identity Protection",
    "Governance, Risk & Compliance (GRC)",
    "Incident Response & Forensics",
  ],
  "Network Security": [
    "Core Infrastructure Services",
    "Connectivity & Transport",
    "Network Security Services",
    "Delivery & Performance",
    "Managed & Emerging Services",
  ],
  "Cloud": [
    "Compute Services",
    "Storage Services",
    "Database Services",
    "Networking & Content Delivery",
    "Management & Governance",
    "Specialized Cloud Services",
  ],
  "Data & AI": [
    "Machine Learning Platforms",
    "Generative AI & Large Language Models (LLMs)",
    "Applied AI Services (Pre-trained APIs)",
    "Data Analytics & Warehousing",
    "Business Intelligence (BI)",
    "Data Integration & Governance",
  ],
  "Data Engineering & Manufacturing": [
    "Specialized Manufacturing Data Platforms",
    "Industrial Data Ingestion & Connectivity",
    "Core Data Engineering for Manufacturing",
    "Applied AI & Predictive Services",
    "Common Data Concepts in Manufacturing",
  ],
  "Supply Chain": [
    "Core Supply Chain Management (SCM) Systems",
    "Cloud-Specific Supply Chain Services",
    "Visibility & \"Control Tower\" Services",
    "Data Engineering & Integration Services",
    "Emerging Tech in Supply Chain",
    "IT Hardware Supply Chain (Internal IT)",
  ],
  "Managed Services": [
    "Managed Infrastructure & Networks",
    "Managed Security Services (MSS)",
    "Managed Cloud Services",
    "Data Protection & Business Continuity",
    "Support & Help Desk",
    "Strategic IT Consulting (vCIO)",
  ],
  "Technology Transformation": [
    "Cloud Transformation & Modernization",
    "DevOps & Engineering Transformation",
    "Data & AI Transformation",
    "Digital Workplace & Experience Transformation",
    "Strategic Change & Governance (vCTO/vCDO)",
    "Automation & RPA (Robotic Process Automation)",
  ],
  "Cloud Infrastructure": [
    "Compute Services",
    "Storage Services",
    "Networking Services",
    "Security & Identity",
    "Infrastructure Management (DevOps)",
  ],
};

const servicesList = Object.keys(servicesWithDetails);

export default function ServicesPage() {
  useSEO(pageMetadata.services);

  return (
    <PageLayout mainClassName="pt-32 pb-24 relative overflow-hidden">
        {/* Ambient background */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-125 bg-primary/8 blur-[120px] rounded-full pointer-events-none" aria-hidden="true" />
        <div
          className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
          aria-hidden="true"
        />

        <ParallaxSection>
        <div className="container mx-auto px-6 relative z-10">
          {/* Header */}
          <motion.div
            className="text-center max-w-3xl mx-auto mb-20"
            variants={stagger}
            initial="hidden"
            animate="show"
          >
            <motion.div
              variants={fadeIn}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest mb-6"
            >
              <Wrench className="w-3 h-3" />
              Our Services
            </motion.div>
            <motion.h1
              variants={fadeIn}
              className="text-5xl md:text-7xl font-black tracking-tighter mb-6"
            >
              Comprehensive Service{" "}
              <span className="text-primary italic">Portfolio</span>
            </motion.h1>
            <motion.p
              variants={fadeIn}
              className="text-xl text-muted-foreground leading-relaxed"
            >
              Specialized services across 30+ service categories with comprehensive sub-service offerings for every industry need.
            </motion.p>
          </motion.div>

          {/* Services List */}
          <TooltipProvider delayDuration={100}>
            <motion.div
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-24"
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.1 }}
            >
              {servicesList.map((service) => (
                <ServiceItem key={service} service={service} />
              ))}
            </motion.div>
          </TooltipProvider>

          <motion.div
            className="grid grid-cols-3 gap-6 max-w-2xl mx-auto"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {stats.map((stat) => (
              <motion.div
                key={`bottom-${stat.label}`}
                variants={fadeIn}
                className="glass-card p-6 rounded-3xl text-center group hover:-translate-y-1 transition-transform duration-500"
              >
                <div className="text-4xl font-black text-primary tracking-tighter mb-1">
                  {stat.value}
                </div>
                <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
        </ParallaxSection>
    </PageLayout>
  );
}

function ServiceItem({ service }: { service: string }) {
  const details = servicesWithDetails[service] || [];

  return (
    <motion.div variants={fadeIn}>
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="p-4 text-center cursor-pointer group">
            <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
              {service}
            </span>
          </div>
        </TooltipTrigger>
        <TooltipContent
          side="top"
          sideOffset={8}
          className="w-72 p-0 bg-white border border-primary/10 shadow-2xl rounded-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent px-4 py-3 border-b border-primary/10">
            <span className="text-sm font-black text-primary uppercase tracking-wide">
              {service}
            </span>
          </div>

          {/* Sub-services List */}
          <div className="p-3 max-h-64 overflow-y-auto">
            <ul className="space-y-1.5">
              {details.map((detail, index) => (
                <li
                  key={index}
                  className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-primary/5 transition-colors cursor-pointer group/item"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/40 group-hover/item:bg-primary transition-colors shrink-0" />
                  <span className="text-xs text-muted-foreground group-hover/item:text-foreground transition-colors">
                    {detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </TooltipContent>
      </Tooltip>
    </motion.div>
  );
}
