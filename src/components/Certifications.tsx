import { motion } from "motion/react";
import { BadgeCheck, ExternalLink } from "lucide-react";

const certifications = [
  { title: "Machine Learning Specialization", issuer: "DeepLearning.AI", date: "2024" },
  { title: "Generative AI Developer with Gemini", issuer: "Google Cloud", date: "2024" },
  { title: "Full Stack Web Development", issuer: "IBM", date: "2023" },
  { title: "NLP & Advanced Analytics", issuer: "Stanford Online", date: "2023" }
];

export default function Certifications() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-brand-cyan uppercase tracking-widest text-sm font-bold mb-4 block">Validation</span>
        <h2 className="text-4xl md:text-5xl font-bold font-display">Certifications</h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {certifications.map((cert, idx) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="bg-[#111827]/70 backdrop-blur-xl p-6 rounded-2xl flex items-center gap-6 group hover:border-brand-cyan/20 transition-all border border-white/10 shadow-xl"
          >
            <div className="w-16 h-16 bg-brand-cyan/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <BadgeCheck className="w-8 h-8 text-brand-cyan" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-1">{cert.title}</h3>
              <div className="flex items-center gap-3 text-sm">
                <span className="text-gray-400">{cert.issuer}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                <span className="text-brand-cyan/80 font-medium">{cert.date}</span>
              </div>
            </div>
            <button className="p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors opacity-0 group-hover:opacity-100">
              <ExternalLink className="w-4 h-4 text-gray-400" />
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
