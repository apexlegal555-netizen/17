import teamImage from "@/assets/team-image.jpg";
import { motion } from "framer-motion";
import { fadeIn, stagger } from "@/lib/animations";
import { ContactForm } from "@/components/ContactForm";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Users } from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import { pageMetadata, siteConfig } from "@/data/site";
import { useSEO } from "@/hooks/useSEO";

export default function ContactPage() {
  useSEO(pageMetadata.contact);

  return (
    <PageLayout mainClassName="pt-32 pb-0 relative overflow-hidden">
      <section className="py-32 bg-background relative overflow-hidden" aria-labelledby="cta-heading">
        {/* Background Flow Element */}
        <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[120%] h-64 bg-primary/5 blur-[100px] rounded-full pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            className="text-center mb-20"
            variants={stagger}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest mb-6">
              Contact Engineering
            </motion.div>
            <motion.h2
              id="cta-heading"
              className="text-4xl md:text-6xl font-black text-foreground mb-6 tracking-tighter"
              variants={fadeIn}
            >
              Ready to <span className="text-primary italic">Transform</span> <br /> Your Business?
            </motion.h2>
            <motion.p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed" variants={fadeIn}>
              Join the forward-thinking organizations building their future on our
              dependable AI infrastructure. Let's start the conversation.
            </motion.p>
          </motion.div>

          <motion.div
            className="grid lg:grid-cols-2 gap-12 items-stretch"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {/* Contact Form Container */}
            <motion.div variants={fadeIn} className="relative rounded-[2.5rem] overflow-hidden group shadow-2xl bg-section-dark text-white p-8 md:p-12 border border-border/10">
              <div className="absolute top-0 right-0 w-40 h-40 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" aria-hidden="true"></div>
              <div className="relative z-10">
                <ContactForm />
              </div>
            </motion.div>

            {/* Join Team / Recruitment Block */}
            <motion.div className="relative rounded-[2.5rem] overflow-hidden group shadow-2xl" variants={fadeIn}>
              <img
                src={teamImage}
                alt={`${siteConfig.name} team collaborating`}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/40 to-transparent" />

              <div className="relative z-10 h-full flex flex-col justify-end p-12 space-y-8">
                <div className="glass-card p-8 rounded-3xl border-white/10 backdrop-blur-xl">
                  <div className="space-y-5 pb-6 mb-6 border-b border-white/10">
                    <a href="/" className="inline-block group">
                      <img alt="ValuStrat logo" className="w-auto transition-all duration-500 group-hover:scale-105 group-active:scale-95 border-0 outline-none bg-transparent shadow-none" src="/ValuStratlogo.png" style={{height: '200px', border: '0px', background: 'transparent', boxShadow: 'none'}} />
                    </a>

                    <div className="space-y-4">
                      <h3 className="text-lg font-black text-white tracking-tight">Office Information</h3>

                      <div className="space-y-1.5">
                        <p className="text-[11px] font-black uppercase tracking-[0.18em] text-primary/80">Address</p>
                        <p className="text-slate-300 text-sm leading-relaxed font-medium">
                          Protons Parkside Residency, APT B1 8-2-468/A /1<br />
                          Road No 5, Banjara Hills<br />
                          Hyderabad, Telangana, India, 500034
                        </p>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <p className="text-[11px] font-black uppercase tracking-[0.18em] text-primary/80">Phone</p>
                          <p className="text-slate-300 text-sm font-medium">+914035866390</p>
                        </div>

                        <div className="space-y-1.5">
                          <p className="text-[11px] font-black uppercase tracking-[0.18em] text-primary/80">Email</p>
                          <p className="text-slate-300 text-sm font-medium">valustratadvisory@gmail.com</p>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <p className="text-[11px] font-black uppercase tracking-[0.18em] text-primary/80">Business Hours</p>
                        <p className="text-slate-300 text-sm font-medium">Monday - Saturday: 9:00 AM - 6:00 PM</p>
                        <p className="text-slate-300 text-sm font-medium">Sunday: Closed</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 pb-6 mb-6 border-b border-white/10">
                    <h4 className="text-base font-black text-white">Why Choose ValuStrat?</h4>
                    <ul className="space-y-2 text-slate-300 text-sm leading-relaxed">
                      <li className="flex items-start gap-2"><span className="text-primary">•</span><span>Proven track record of successful strategic implementations</span></li>
                      <li className="flex items-start gap-2"><span className="text-primary">•</span><span>Industry-leading expertise across multiple sectors</span></li>
                      <li className="flex items-start gap-2"><span className="text-primary">•</span><span>Customized solutions tailored to your unique needs</span></li>
                      <li className="flex items-start gap-2"><span className="text-primary">•</span><span>Collaborative approach with transparent communication</span></li>
                    </ul>
                  </div>

                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-2 bg-primary/20 rounded-lg">
                      <Users className="text-primary w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-black text-white">Join Our Team</h3>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    Be part of a high-performing group of engineers and researchers solving
                    complex challenges and shaping the future of industrial AI.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button
                      asChild
                      variant="default"
                      className="rounded-full h-12 px-8 font-bold bg-primary text-white group"
                    >
                      <a href={`mailto:${siteConfig.careersEmail}`}>
                        SEE OPEN ROLES
                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </a>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="rounded-full h-12 px-8 font-bold text-white bg-[#f07a1f] border-[#f07a1f] hover:bg-[#d96812] hover:border-[#d96812]"
                    >
                      <a href={`mailto:${siteConfig.careersEmail}`}>
                        OUR CULTURE
                        <Mail className="ml-2 w-4 h-4" />
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
