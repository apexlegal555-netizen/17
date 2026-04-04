import { motion } from "framer-motion";
import { fadeIn, stagger } from "@/lib/animations";
import { Quote, Star } from "lucide-react";
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Gaurav",
    role: "Chief Product Officer",
    company: "BrightReturn",
    text: "Implementing FloTorch's capabilities has enhanced AI experimentation, indexing, and retrieval. The focus on open-source experimentation and scalable production enables us to deliver efficient, compliant AI solutions.",
    color: "from-blue-500 to-cyan-400"
  },
  {
    name: "Mohan Reddy",
    role: "Co-Founder & CTO",
    company: "SkyHive",
    text: "They helped us develop our domain-specific HR AI solution using fine-tuned LLM models on AWS. Their expertise delivered a 65% improvement in labor market prediction accuracy and reduced our operational costs by over 30%.",
    color: "from-purple-500 to-pink-400"
  },
  {
    name: "Igor Ganapolsky",
    role: "Owner",
    company: "Boats Group",
    text: "The team delivered a truly world-class, AI-powered newsletter product. Their deep expertise in AWS, web development, and AI/ML infrastructure was evident throughout the project.",
    color: "from-orange-500 to-amber-400"
  },
  {
    name: "Raja Krishnamurthy",
    role: "VP - Security & Innovation",
    company: "ERPA",
    text: "The team demonstrated an impressive level of involvement and commitment throughout the engagement. Their collaborative approach ensured a smooth and highly productive process from start to finish.",
    color: "from-emerald-500 to-teal-400"
  },
];

const brands = [
  "BrightReturn", "SkyHive", "Boats Group", "ERPA", "TechFlow", "QuantumAI", "NexusData", "ScaleLabs"
];

/**
 * TestimonialsSection
 * 
 * Features a high-fidelity testimonial slider with glassmorphism 
 * and a brand logo marquee for maximum credibility.
 */
  const TestimonialsSection = () => {
    return (
      <section className="py-32 bg-section-dark overflow-hidden relative" aria-labelledby="testimonials-heading">
        {/* Decorative background circle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          className="text-center mb-20" 
          variants={stagger} 
          initial="hidden" 
          whileInView="show" 
          viewport={{ once: true }}
        >
          <motion.div variants={fadeIn} className="flex justify-center gap-1 mb-6">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="w-5 h-5 fill-primary text-primary" />
            ))}
          </motion.div>
          <motion.h2 
            id="testimonials-heading" 
            className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter" 
            variants={fadeIn}
          >
            Engineering Trust <br />
            <span className="text-primary italic">Global Impact</span>
          </motion.h2>
          <motion.p className="text-slate-400 text-lg max-w-2xl mx-auto" variants={fadeIn}>
            Hear from product leaders and technical executives who have successfully deployed 
            our production-grade AI architectures.
          </motion.p>
        </motion.div>

        {/* Brand Marquee */}
        <div className="relative mb-24 py-10 border-y border-white/5 overflow-hidden">
          <div className="marquee flex gap-12 whitespace-nowrap">
            {[...brands, ...brands].map((brand, i) => (
              <span key={i} className="text-3xl font-black text-white/10 uppercase tracking-widest hover:text-primary transition-colors cursor-default">
                {brand}
              </span>
            ))}
          </div>
        </div>

        {/* Testimonials Carousel */}
        <motion.div 
          variants={fadeIn} 
          initial="hidden" 
          whileInView="show" 
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {testimonials.map((t, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/2 pl-6">
                  <div className="glass-card h-full p-10 rounded-[2.5rem] border-white/5 flex flex-col justify-between group transition-all duration-500 hover:border-primary/20">
                    <div className="relative">
                      <Quote className="w-12 h-12 text-primary/20 absolute -top-4 -left-4" />
                      <p className="text-lg text-slate-300 leading-relaxed mb-10 relative z-10 italic">
                        "{t.text}"
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-5">
                      <Avatar className="w-14 h-14 border-2 border-white/10">
                        <AvatarFallback className={`bg-gradient-to-br ${t.color} text-white font-black text-xl`}>
                          {t.name[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-bold text-white text-lg leading-none mb-1">{t.name}</p>
                        <p className="text-sm text-primary/80 font-semibold mb-0.5">
                          {t.role}
                        </p>
                        <p className="text-xs text-slate-500 uppercase tracking-widest font-black">
                          {t.company}
                        </p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            
            <div className="hidden md:flex justify-center gap-4 mt-12">
              <CarouselPrevious className="static translate-y-0 h-14 w-14 rounded-full border-white/10 bg-white/5 hover:bg-primary text-white" />
              <CarouselNext className="static translate-y-0 h-14 w-14 rounded-full border-white/10 bg-white/5 hover:bg-primary text-white" />
            </div>
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

