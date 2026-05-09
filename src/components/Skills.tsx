import { motion } from "motion/react";

const skillCategories = [
  {
    title: "Languages",
    skills: ["Python", "Java", "C"],
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "Frontend",
    skills: ["HTML", "CSS", "JS", "React.js", "Next.js", "Tailwind CSS"],
    color: "from-cyan-500 to-teal-500"
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "Flask", "FastAPI"],
    color: "from-purple-500 to-brand-purple"
  },
  {
    title: "Tools",
    skills: ["Git", "Docker", "Google Colab", "Jupyter Notebook"],
    color: "from-orange-500 to-red-500"
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "MongoDB"],
    color: "from-brand-purple to-pink-500"
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-brand-cyan uppercase tracking-widest text-sm font-bold mb-4 block">Abilities</span>
        <h2 className="text-4xl md:text-5xl font-bold font-display">Technical Toolkit</h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category, idx) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="bg-[#111827]/70 backdrop-blur-xl p-8 rounded-3xl group relative overflow-hidden h-full border border-white/10 shadow-2xl"
          >
            {/* Background Glow */}
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-20 blur-3xl transition-opacity duration-500 -z-10`} />
            
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <span className={`w-2 h-8 rounded-full bg-gradient-to-b ${category.color}`} />
              {category.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span 
                  key={skill}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-mono tracking-wider uppercase hover:border-brand-cyan/50 hover:bg-brand-cyan/10 transition-all cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
