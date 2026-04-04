export interface TeamMember {
  name: string;
  title: string;
  desc: string;
  gradient: string;
}

export const teamMembers: TeamMember[] = [
  {
    name: "Sarah Johnson",
    title: "Managing Partner",
    desc: "20+ years in strategic AI consulting with expertise in enterprise architecture and digital transformation.",
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    name: "Michael Chen",
    title: "Chief Technology Officer",
    desc: "Expert in distributed systems and cloud-native AI infrastructure with extensive experience in large-scale ML deployments.",
    gradient: "from-purple-500 to-pink-400",
  },
  {
    name: "Emily Rodriguez",
    title: "Head of AI Research",
    desc: "Specializes in NLP, generative AI, and retrieval-augmented generation with a focus on production-grade LLM systems.",
    gradient: "from-orange-500 to-amber-400",
  },
  {
    name: "David Thompson",
    title: "VP of Engineering",
    desc: "Former AWS principal engineer with deep expertise in MLOps pipelines, data engineering, and high-availability systems.",
    gradient: "from-emerald-500 to-teal-400",
  },
  {
    name: "Lisa Wang",
    title: "Director of Data Science",
    desc: "Experienced data scientist with a track record of building predictive analytics and computer vision solutions at scale.",
    gradient: "from-rose-500 to-pink-400",
  },
  {
    name: "Robert Kim",
    title: "Head of Cloud Architecture",
    desc: "Multi-cloud strategist with expertise in infrastructure-as-code, Kubernetes orchestration, and edge computing.",
    gradient: "from-indigo-500 to-blue-400",
  },
];
