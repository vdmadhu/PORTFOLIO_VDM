import { motion } from "motion/react";
import { Trophy, Award, Star, Zap, FileText } from "lucide-react";

const achievements = [
  {
    title: "IEEE YESIST12 Grand Finale",
    subtitle: "Malaysia stage - Pitched our project on an International platform.",
    icon: Trophy,
    color: "from-yellow-500/20 to-orange-500/20"
  },
  {
    title: "NPTEL STAR",
    subtitle: "Certified as NPTEL STAR under Believer and Motivated Learner Category.",
    icon: Star,
    color: "from-blue-500/20 to-cyan-500/20"
  },
  {
    title: "IBM Generative AI Workshop",
    subtitle: "Gaining hands-on exposure to modern AI techniques.",
    icon: Zap,
    color: "from-purple-500/20 to-pink-500/20"
  },
  {
    title: "Ideathon 4.0 - 2nd Prize",
    subtitle: "Secured IInd prize for presenting CRAE project.",
    icon: Award,
    color: "from-green-500/20 to-emerald-500/20"
  },
  {
    title: "Research Publications",
    subtitle: "Published paper under CRAE and Geo Rescue Drone projects.",
    icon: FileText,
    color: "from-cyan-500/20 to-brand-purple/20"
  },
  {
    title: "IIT Madras Technical Workshop",
    subtitle: "Completed a 3-day Technical workshop at IIT Madras Research Park (PALS).",
    icon: Zap,
    color: "from-orange-500/20 to-yellow-500/20"
  }
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-brand-purple uppercase tracking-widest text-sm font-bold mb-4 block">Milestones</span>
        <h2 className="text-4xl md:text-5xl font-bold font-display">Major Achievements</h2>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {achievements.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className={`bg-[#111827]/70 backdrop-blur-xl relative p-8 rounded-[32px] overflow-hidden group hover:bg-white/5 transition-all h-full border border-white/10 shadow-2xl`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`} />
            
            <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6 border border-white/10 group-hover:scale-110 transition-transform">
              <item.icon className="w-7 h-7 text-brand-cyan" />
            </div>
            
            <h3 className="text-xl font-bold mb-2 group-hover:text-brand-cyan transition-colors">{item.title}</h3>
            <p className="text-gray-500 text-[11px] font-medium leading-relaxed">{item.subtitle}</p>
          </motion.div>
        ))}
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-16 glass md:p-12 p-8 rounded-[40px] text-center border-brand-purple/20 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-purple/5 blur-3xl -z-10" />
        <h3 className="text-2xl font-bold mb-4">Research & Publications</h3>
        <p className="max-w-2xl mx-auto text-gray-400">
          Contributed to multiple research domains including climate change mitigation through AI and 
          autonomous rescue systems. Actively exploring the intersection of deep learning and real-world sustainability.
        </p>
      </motion.div>
    </section>
  );
}
