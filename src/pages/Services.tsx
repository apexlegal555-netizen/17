import { motion } from "framer-motion";
import { fadeIn, stagger } from "@/lib/animations";
import { Wrench } from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import ParallaxSection from "@/components/ParallaxSection";
import { pageMetadata } from "@/data/site";
import { useSEO } from "@/hooks/useSEO";

const stats = [
  { value: "30+", label: "Service Categories" },
  { value: "500+", label: "Completed Projects" },
  { value: "98%", label: "Client Satisfaction" },
];

const servicePortfolio = [
  {
    title: "Agriculture & Cooperation",
    points: [
      "Agriculture",
      "Agrichemicals and Fertilisers Law",
      "Food and Agri-tech Law",
      "Land Acquisition",
      "Estate and Succession Planning",
      "Contract Drafting",
      "Cooperative Law",
      "Farm Business Structuring",
      "Agricultural Finance",
      "Water Rights",
      "Agribusiness Transactions",
      "Crop Insurance",
      "Farm Equipment Financing",
    ],
  },
  {
    title: "Animal Husbandry & Fishing",
    points: [
      "Animal Welfare Law",
      "Fisheries Law",
      "Marine Resource Management",
      "Livestock Trading",
      "Dairy Industry Law",
      "Animal Transportation Law",
      "Breeding Rights",
    ],
  },
  {
    title: "Art & Culture",
    points: [
      "Artwork Advisory Practice",
      "Intellectual Property (Art)",
      "Cultural Heritage Law",
      "Museum Law",
      "Gallery Contracts",
      "Art Authentication",
      "Art Insurance",
      "Cultural Property Protection",
      "Artist Rights",
      "Exhibition Agreements",
      "Copyright in Creative Works",
    ],
  },
  {
    title: "Chemicals & Fertilizers",
    points: [
      "Chemicals Law",
      "Product Liability",
      "Chemical Manufacturing Law",
      "Hazardous Materials Law",
      "Chemical Transport Law",
      "Chemical Patents",
      "Chemical Trade Law",
    ],
  },
  {
    title: "Coal & Mine",
    points: [
      "Mining and Metals Law",
      "Mining Rights",
      "Coal Mining Law",
      "Mine Safety Law",
      "Mineral Rights",
      "Mining Contracts",
      "Coal Transportation",
      "Mine Closure Planning",
      "Mining Equipment Finance",
      "Coal Trade Agreements",
      "Mining Labor Law",
    ],
  },
  {
    title: "Commerce & Industry",
    points: [
      "Corporate Law",
      "Commercial Litigation",
      "Trade Law",
      "Business Formation",
      "Commercial Contracts",
      "Competition Law",
      "Consumer Protection",
      "Industrial Relations",
      "Supply Chain Law",
      "Commercial Real Estate",
      "Import/Export Law",
      "Commercial Arbitration",
    ],
  },
  {
    title: "Communications & Information Technology",
    points: [
      "Technology, Media, and Telecommunications Law",
      "Data Privacy and Cybersecurity",
      "IT/ITeS Transactions",
      "Technology Policy",
      "Software Licensing",
      "Cloud Computing Law",
      "Digital Media Law",
      "Internet Governance",
    ],
  },
  {
    title: "Defence",
    points: [
      "Defence Procurement",
      "Government Contracts",
      "Defense Industry Law",
      "Military Contracts",
      "Arms Export Control",
      "Defense Technology Transfer",
      "Security Clearance Law",
      "Defense Trade Law",
      "National Security Law",
    ],
  },
  {
    title: "Education & Training",
    points: [
      "Education Law",
      "Ed-tech Law",
      "Educational Institution Governance",
      "Student Rights",
      "Teacher Employment Law",
      "School Finance",
      "Educational Technology Contracts",
      "Academic Freedom",
      "School Safety Law",
    ],
  },
  {
    title: "Employment & Labour",
    points: [
      "Labour and Employment Law",
      "Employment Disputes",
      "Collective Bargaining",
      "Workplace Safety",
      "Employment Contracts",
      "Discrimination Law",
      "Wage and Hour Law",
      "Worker Compensation",
      "Union Relations",
      "Employment Immigration",
      "Workplace Investigations",
    ],
  },
  {
    title: "Energy & Power",
    points: [
      "Energy Law",
      "Power Transmission",
      "Renewable Energy Law",
      "Energy Transition Law",
      "Power Purchase Agreements",
      "Energy Project Finance",
      "Energy Infrastructure",
      "Oil & Gas Law",
      "Solar and Wind Law",
      "Energy Trading",
      "Grid Connection Agreements",
    ],
  },
  {
    title: "Environment & Natural Resources",
    points: [
      "Environment and Climate Change Law",
      "Natural Resource Law",
      "Environmental Impact Assessment",
      "Climate Change Litigation",
      "Pollution Control",
      "Waste Management Law",
      "Forest Law",
      "Water Law",
      "Biodiversity Law",
      "Green Finance",
    ],
  },
  {
    title: "Finance, Banking & Insurance",
    points: [
      "Banking and Finance Law",
      "Insurance Law",
      "Capital Markets",
      "Asset Finance",
      "Corporate Finance",
      "Investment Management",
      "Securities Law",
      "Fintech Law",
      "Payment Systems",
      "Credit Law",
    ],
  },
  {
    title: "Food & Public Distribution",
    points: [
      "Food and Beverages Law",
      "Food Supply Chain Law",
      "Public Distribution System Law",
      "Food Security Law",
      "Agricultural Marketing",
      "Food Processing Law",
      "Food Import/Export",
    ],
  },
  {
    title: "Forestry & Wildlife",
    points: [
      "Forest Law",
      "Wildlife Protection Law",
      "Conservation Law",
      "Timber Rights",
      "Forest Management Agreements",
      "Wildlife Trade Law",
      "Protected Area Law",
      "Biodiversity Conservation",
      "Forest Carbon Credits",
      "Eco-tourism Law",
    ],
  },
  {
    title: "Governance & Administration",
    points: [
      "Government and Public Sector Practice",
      "Administrative Law",
      "Public Policy",
      "Government Procurement",
      "Public-Private Partnerships",
      "Public Sector Employment",
      "Government Contracts",
      "Administrative Appeals",
      "Municipal Law",
    ],
  },
  {
    title: "Health & Family Welfare",
    points: [
      "Healthcare Law",
      "Pharmaceuticals and Healthcare Law",
      "Medical Devices Law",
      "Health Insurance",
      "Medical Malpractice",
      "Healthcare Privacy",
      "Telemedicine Law",
      "Clinical Trials",
      "Drug Approval",
      "Healthcare Finance",
      "Public Health Law",
    ],
  },
  {
    title: "Home Affairs & National Security",
    points: [
      "National Security Law",
      "Immigration Law",
      "Border Security Law",
      "Internal Security",
      "Counter-terrorism Law",
      "Emergency Powers",
      "Public Safety",
      "Disaster Management Law",
      "Law Enforcement",
      "Security Services Law",
      "Intelligence Law",
      "Civil Defense",
    ],
  },
  {
    title: "Housing & Urban Development",
    points: [
      "Real Estate Law",
      "Housing Finance",
      "Urban Planning Law",
      "Construction Law",
      "Housing Law",
      "Municipal Development",
      "Smart Cities Law",
      "Urban Infrastructure",
      "Housing Rights",
      "Property Development",
      "Zoning Law",
      "Building Codes",
    ],
  },
  {
    title: "Information & Broadcasting",
    points: [
      "Media and Entertainment Law",
      "Information Technology Law",
      "Media Licensing",
      "Broadcasting Rights",
      "Digital Media",
      "Press Law",
      "Information Access Rights",
      "Media Ethics",
      "Content Creation Agreements",
    ],
  },
  {
    title: "International Affairs",
    points: [
      "International Law",
      "Trade Law",
      "Diplomatic Law",
      "International Arbitration",
      "Cross-border Transactions",
      "Treaty Law",
      "International Commercial Law",
      "Foreign Investment Law",
      "International Dispute Resolution",
      "Immigration Law",
      "International Tax",
      "Export Control",
    ],
  },
  {
    title: "Law & Justice",
    points: [
      "Litigation",
      "Constitutional Law",
      "Criminal Law",
      "Civil Rights Law",
      "Judicial Administration",
      "Legal Aid",
      "Bar Law",
      "Court Administration",
      "Legal Education",
      "Access to Justice",
      "Legal Ethics",
      "Judicial Review",
    ],
  },
  {
    title: "People & Organisations",
    points: [
      "Human Resources Law",
      "Organizational Development",
      "Corporate Governance",
      "NGO Law",
      "Social Enterprise Law",
      "Volunteer Management",
      "Non-profit Law",
      "Community Organizations",
      "Social Impact Law",
      "Charity Law",
      "Foundation Law",
    ],
  },
  {
    title: "Petroleum, Oil & Natural Gas",
    points: [
      "Oil & Gas Law",
      "Energy Contracts",
      "Upstream/Downstream Operations",
      "Pipeline Law",
      "Petroleum Products",
      "Natural Gas Distribution",
      "Energy Trading",
      "Petrochemical Law",
      "Exploration Rights",
      "Energy Joint Ventures",
    ],
  },
  {
    title: "Rural Development & Panchayati Raj",
    points: [
      "Rural Development Law",
      "Panchayati Raj Law",
      "Rural Finance",
      "Village Governance",
      "Rural Infrastructure",
      "Rural Employment Law",
      "Community Development",
      "Land Records",
      "Rural Housing",
      "Watershed Management",
      "Rural Technology",
    ],
  },
  {
    title: "Science, Technology & Research",
    points: [
      "Technology Law",
      "Research and Development Law",
      "Intellectual Property",
      "Patent Law",
      "Technology Transfer",
      "Innovation Law",
      "Research Ethics",
      "Clinical Research",
      "Technology Licensing",
      "Scientific Publication Law",
    ],
  },
  {
    title: "Social Justice & Empowerment",
    points: [
      "Civil Rights Law",
      "Anti-discrimination Law",
      "Social Welfare Law",
      "Disability Rights",
      "Gender Justice",
      "Minority Rights",
      "Social Security Law",
      "Affirmative Action",
      "Human Rights",
      "Child Protection",
      "Elder Law",
      "Social Justice Litigation",
    ],
  },
  {
    title: "Tourism",
    points: [
      "Tourism Law",
      "Hospitality Law",
      "Travel and Tourism Contracts",
      "Tourism Infrastructure",
      "Tourist Rights",
      "Heritage Tourism",
      "Eco-tourism Law",
      "Tourism Finance",
      "Hotel and Resort Law",
      "Tourism Promotion",
    ],
  },
  {
    title: "Transport & Infrastructure",
    points: [
      "Transport Law",
      "Infrastructure Law",
      "Transportation Law",
      "Logistics Law",
      "Roads and Highways",
      "Aviation Law",
      "Maritime Law",
      "Railway Law",
      "Public Transportation",
      "Infrastructure Finance",
      "Traffic Law",
      "Transportation Safety",
    ],
  },
  {
    title: "Youth Affairs & Sports",
    points: [
      "Sports Law",
      "Youth Development Law",
      "Athletic Contracts",
      "Sports Broadcasting",
      "Olympic Law",
      "Sports Arbitration",
      "Youth Employment",
      "Sports Marketing",
      "Athlete Rights",
      "Sports Facility Management",
      "Youth Welfare Law",
    ],
  },
];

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
              Specialized services across 30+ sectors with comprehensive sub-service offerings for every industry need.
            </motion.p>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-3 gap-6 max-w-2xl mx-auto mb-24"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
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

          {/* Services Grid */}
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
          >
            {servicePortfolio.map((service) => (
              <motion.div
                key={service.title}
                variants={fadeIn}
                className="glass-card rounded-3xl p-8 group hover:border-primary/30 hover:-translate-y-1 transition-all duration-500 flex flex-col"
              >
                <h3 className="text-xl font-black text-foreground mb-1 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>

                <ul className="space-y-2.5 grow mt-4">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm text-muted-foreground"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/40 mt-1.5 shrink-0 group-hover:bg-primary transition-colors" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>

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
