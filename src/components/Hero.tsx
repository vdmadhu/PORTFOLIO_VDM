import { motion } from "motion/react";
import { Github, Linkedin, Mail, FileDown, Rocket } from "lucide-react";
import { useEffect, useState } from "react";

export default function Hero() {
  const [text, setText] = useState("");
  const fullText = "AI Engineer | Full Stack Developer | ML Research Enthusiast";
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + fullText[index]);
        setIndex((prev) => prev + 1);
      }, 50);
      return () => clearTimeout(timeout);
    }
  }, [index]);

  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-center relative px-6 py-20 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="mb-8"
      >
        <div className="relative inline-block p-1 bg-gradient-to-r from-brand-cyan to-brand-purple rounded-full overflow-hidden">
          <div className="bg-brand-bg rounded-full p-2">
             <div className="w-32 h-32 md:w-40 md:h-40 rounded-full flex items-center justify-center bg-brand-card">
                <Rocket className="w-16 h-16 text-brand-cyan" />
             </div>
          </div>
        </div>
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="text-5xl md:text-7xl font-bold font-display mb-4 tracking-tighter"
      >
        MADHUMITHA <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-cyan to-brand-purple">VD</span>
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="min-h-[1.5rem]"
      >
        <p className="text-xl md:text-2xl text-gray-400 font-medium">
          {text}
          <span className="inline-block w-1 h-6 ml-1 bg-brand-cyan animate-pulse align-middle" />
        </p>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="max-w-2xl mt-6 text-gray-400 leading-relaxed"
      >
        Building intelligent systems and scalable applications. Passionate about machine learning, 
        natural language processing, and creating real-world impact through innovative technology.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="flex flex-wrap items-center justify-center gap-4 mt-10"
      >
        <button 
          onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          className="px-8 py-3 bg-white text-brand-bg hover:bg-gray-200 rounded-full font-semibold transition-all transform hover:scale-105"
        >
          View Projects
        </button>
        <button 
          onClick={() => window.dispatchEvent(new CustomEvent('open-resume'))}
          className="px-8 py-3 bg-[#111827]/70 backdrop-blur-xl flex items-center gap-2 rounded-full font-semibold hover:bg-white/10 transition-all transform hover:scale-105 border border-white/10"
        >
          <FileDown className="w-4 h-4" />
          Resume
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="flex items-center gap-6 mt-12"
      >
        <a href="https://github.com/MADHUMITHA013" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-cyan transition-colors transform hover:scale-110">
          <Github className="w-6 h-6" />
        </a>
        <a href="https://www.linkedin.com/in/madhumitha-vd-2317b2272" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-cyan transition-colors transform hover:scale-110">
          <Linkedin className="w-6 h-6" />
        </a>
        <a href="mailto:vdmadhu05@gmail.com" className="text-gray-400 hover:text-brand-cyan transition-colors transform hover:scale-110">
          <Mail className="w-6 h-6" />
        </a>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-32 hidden md:block"
      >
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex items-start justify-center p-1">
          <div className="w-1 h-2 bg-brand-cyan rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
