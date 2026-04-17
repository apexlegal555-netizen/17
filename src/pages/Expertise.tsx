import { PageLayout } from "@/components/layout/PageLayout";
import { pageMetadata } from "@/data/site";
import { useSEO } from "@/hooks/useSEO";

export default function ExpertisePage() {
  useSEO(pageMetadata.expertise);

  const financeItems = [
    "Asset finance",
    "Financial services advisory and regulatory",
    "Funds and asset management",
    "Global loans and structured debt solutions",
    "Leveraged finance and high yield",
    "Project development and finance",
    "Tax",
    "Fund liquidity solutions",
    "Insurance",
    "Real estate",
    "Sovereign debt",
    "Sustainable finance",
    "Emerging markets finance",
    "Emerging growth",
    "Islamic finance",
    "Restructuring, insolvency and capital solutions",
    "Structured finance, securitizations and CLOs",
    "Trade, commodity and export credit finance",
  ];

  const advisoryItems = [
    "Data privacy and data protection",
    "Environment and climate change",
    "Global employment and compensation",
    "Public company advisory and corporate governance",
    "Tax",
    "White-collar defense and global investigations",
    "Sanctions and international trade",
    "Administrative and public law",
    "Business and human rights",
    "Family office",
    "Foreign direct investment and CFIUS",
    "Private client",
    "Artificial intelligence",
    "Cybersecurity",
    "Financial services advisory and regulatory",
    "Funds and asset management",
    "Restructuring, insolvency and capital solutions",
  ];

  const capitalMarketsItems = [
    "Corporate and M&A",
    "Disputes",
    "Finance",
    "Legal innovation",
    "Administrative and public law",
    "Antitrust",
    "Artificial intelligence",
    "Business and human rights",
    "Cybersecurity",
    "Data privacy and data protection",
    "Environmental",
    "Family office",
    "Financial services advisory and regulatory",
    "Foreign direct investment and CFIUS",
    "Funds and asset management",
    "Global employment and compensation",
    "Private client",
    "Public company advisory and corporate governance",
    "Restructuring, insolvency and capital solutions",
    "Sanctions and international trade",
    "Tax",
    "White-collar defense and global investigations",
    "Asset finance",
    "Corporate trust and agency",
    "Debt capital markets",
    "Derivatives",
    "Emerging growth",
    "Emerging markets finance",
    "Equity capital markets",
    "Fund liquidity solutions",
    "Insurance",
    "Islamic finance",
    "Markets Innovation Group",
    "Private equity",
    "Real estate",
    "Sovereign debt",
    "Structured finance, securitizations and CLOs",
    "Sustainable finance",
  ];

  const corporateItems = [
    "Administrative and public law",
    "Antitrust",
    "Artificial intelligence",
    "Business and human rights",
    "Cybersecurity",
    "Data privacy and data protection",
    "Environmental",
    "Family office",
    "Financial services advisory and regulatory",
    "Foreign direct investment and CFIUS",
    "Funds and asset management",
    "Global employment and compensation",
    "Private client",
    "Public company advisory and corporate governance",
    "Restructuring, insolvency and capital solutions",
    "Sanctions and international trade",
    "Tax",
    "White-collar defense and global investigations",
    "Asset finance",
    "Corporate trust and agency",
    "Debt capital markets",
    "Derivatives",
    "Emerging growth",
    "Emerging markets finance",
    "Equity capital markets",
    "Fund liquidity solutions",
    "Insurance",
    "Islamic finance",
    "Markets Innovation Group",
    "Private equity",
    "Real estate",
    "Sovereign debt",
    "Structured finance, securitizations and CLOs",
    "Sustainable finance",
    "Complex commercial transactions",
    "Digital assets",
    "Intellectual property",
    "M&A, JVs and corporate reorganizations",
    "Project development and finance",
    "Technology transactions",
  ];

  const disputesItems = [
    "Administrative and public law",
    "Artificial intelligence",
    "Asset tracing and recovery litigation",
    "Cybersecurity",
    "Digital assets",
    "Financial services litigation",
    "M&A litigation",
    "Project development and finance",
    "Restructuring, insolvency and capital solutions",
    "Tax",
    "Antitrust",
    "Antitrust litigation",
    "Business and human rights",
    "Data privacy and data protection",
    "Environmental",
    "Insurance",
    "Political law",
    "Public company advisory and corporate governance",
    "Sanctions and international trade",
    "UK: FCA and PRA skilled person (section 166) reviews",
  ];

  return (
    <PageLayout mainClassName="pt-20">
      <section className="bg-white py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mb-12">
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900">Our Expertise</h1>
            <p className="mt-4 text-lg text-slate-600">
              Comprehensive legal expertise across all major practice areas
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 mb-14">
            <article className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-sm font-bold text-primary">01</p>
              <h2 className="mt-2 text-2xl font-black text-slate-900">Discovery Phase</h2>
              <p className="mt-1 text-sm font-semibold text-slate-700">Strategy Discovery</p>
              <p className="mt-3 text-sm text-slate-600">
                We begin with a deep-dive consultation to understand your unique challenges, goals, and industry landscape.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                <li>Consultation</li>
                <li>Analysis</li>
                <li>Assessment</li>
              </ul>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-sm font-bold text-primary">02</p>
              <h2 className="mt-2 text-2xl font-black text-slate-900">Planning Phase</h2>
              <p className="mt-1 text-sm font-semibold text-slate-700">Tailored Expert Planning</p>
              <p className="mt-3 text-sm text-slate-600">
                Our team builds a bespoke plan - powered by data, driven by experience - covering strategy, compliance, and execution pathways.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                <li>Strategy</li>
                <li>Compliance</li>
                <li>Execution</li>
              </ul>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-sm font-bold text-primary">03</p>
              <h2 className="mt-2 text-2xl font-black text-slate-900">Execution Phase</h2>
              <p className="mt-1 text-sm font-semibold text-slate-700">Execute &amp; Guide</p>
              <p className="mt-3 text-sm text-slate-600">
                We stay with you through execution, tracking progress, mitigating risks, and adjusting strategies as needed.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                <li>Tracking</li>
                <li>Risk Management</li>
                <li>Optimization</li>
              </ul>
            </article>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="text-2xl font-black text-slate-900">Finance</h3>
              <ul className="mt-4 grid gap-2 text-sm text-slate-700 md:grid-cols-2">
                {financeItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="text-2xl font-black text-slate-900">Advisory and Regulatory</h3>
              <ul className="mt-4 grid gap-2 text-sm text-slate-700 md:grid-cols-2">
                {advisoryItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="text-2xl font-black text-slate-900">Capital Markets</h3>
              <ul className="mt-4 grid gap-2 text-sm text-slate-700 md:grid-cols-2">
                {capitalMarketsItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="text-2xl font-black text-slate-900">Corporate and M&amp;A</h3>
              <ul className="mt-4 grid gap-2 text-sm text-slate-700 md:grid-cols-2">
                {corporateItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:col-span-2">
              <h3 className="text-2xl font-black text-slate-900">Disputes</h3>
              <ul className="mt-4 grid gap-2 text-sm text-slate-700 md:grid-cols-2 xl:grid-cols-3">
                {disputesItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>

          <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-900 px-6 py-8 text-white">
            <div className="grid gap-6 md:grid-cols-4 md:items-center">
              <div>
                <p className="text-3xl font-black">500+</p>
                <p className="text-sm text-slate-300">Legal Experts</p>
              </div>
              <div>
                <p className="text-3xl font-black">98%</p>
                <p className="text-sm text-slate-300">Success Rate</p>
              </div>
              <div>
                <p className="text-3xl font-black">25+</p>
                <p className="text-sm text-slate-300">Years Experience</p>
              </div>
              <div>
                <a href="#" className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-bold text-slate-900 hover:bg-slate-200 transition-colors">
                  Quick Links
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
