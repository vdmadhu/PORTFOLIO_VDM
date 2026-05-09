import { motion } from "motion/react";
import { Brain, Code, Cpu, Globe } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="md:w-1/2"
        >
          <span className="text-brand-cyan uppercase tracking-widest text-sm font-bold mb-4 block">About Me</span>
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            Designing Future with <br /> AI & Code
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed mb-6">
            I am a dedicated AI Engineer and Full Stack Developer with a passion for building intelligent systems that solve real-world problems. My expertise spans across Machine Learning, Natural Language Processing, and scalable software architecture.
          </p>
          <p className="text-gray-400 text-lg leading-relaxed">
            With a strong foundation in ML research and a creative approach to development, I focus on bridging the gap between cutting-edge AI models and production-ready applications. I am constantly exploring new technologies to enhance user experiences and drive innovation.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="md:w-1/2 grid grid-cols-2 gap-4"
        >
          <AboutCard icon={Brain} title="AI/ML" desc="Deep Learning, NLP & Predictive Analytics" />
          <AboutCard icon={Code} title="Full Stack" desc="Modern Web Architectures" />
          <AboutCard icon={Globe} title="Research" desc="Exploring Climate & Geo-Impact" />
          <AboutCard icon={Cpu} title="Systems" desc="Optimized Embedded Intelligence" />
        </motion.div>
      </div>
    </section>
  );
}

function AboutCard({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) {
  return (
    <div className="bg-[#111827]/70 backdrop-blur-xl p-6 rounded-3xl border border-white/10 hover:border-brand-cyan/40 transition-all duration-300 group shadow-xl">
      <div className="w-12 h-12 bg-gradient-to-tr from-brand-cyan to-brand-purple p-0.5 rounded-xl mb-4 group-hover:scale-110 transition-all shadow-lg shadow-brand-cyan/20">
        <div className="w-full h-full bg-[#0B0F19] rounded-xl flex items-center justify-center">
          <Icon className="w-6 h-6 text-brand-cyan" />
        </div>
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}
