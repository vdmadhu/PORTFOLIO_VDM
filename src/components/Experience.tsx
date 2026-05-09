import { motion } from "motion/react";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    company: "Big-Si-Bucks Innovation Private Limited",
    role: "Full Stack Development Intern",
    period: "Nov 2025 - Dec 2025",
    desc: "Developed and maintained web applications using both front-end and back-end technologies. Worked with HTML, CSS, JavaScript, and backend frameworks to build responsive and user-friendly interfaces."
  },
  {
    company: "Transformative Learning with TechSaksham – Edunet Foundations",
    role: "AI Engineer Intern",
    period: "Feb 2025 - Mar 2025",
    desc: "Developed an AI-powered resume screening and ranking system using NLP techniques to analyze resumes. The system matches candidates with job descriptions and automates efficient shortlisting."
  },
  {
    company: "Vebbox Software Solutions, Chennai",
    role: "Data Analyst Intern",
    period: "Aug 2024 - Feb 2025",
    desc: "Conducted data analysis and reporting to support business decision-making. Built dashboards and visualizations using Power BI and SQL for data-driven insights."
  },
  {
    company: "Pumo Technologies, Chennai",
    role: "Data Science Intern",
    period: "May 2024 - June 2024",
    desc: "Developed data-driven solutions using Python, SQL, and machine learning techniques. Worked on data preprocessing, visualization, and predictive modeling for business insights."
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-brand-cyan uppercase tracking-widest text-sm font-bold mb-4 block">Journey</span>
        <h2 className="text-4xl md:text-5xl font-bold font-display">Work Experience</h2>
      </motion.div>

      <div className="relative border-l border-white/10 ml-4 md:ml-0 md:left-1/2">
        {experiences.map((exp, idx) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`relative mb-16 md:w-1/2 ${idx % 2 === 0 ? 'md:pr-12 md:text-right md:ml-auto md:left-1/2' : 'md:pl-12 md:left-0'}`}
          >
            {/* Timeline Dot */}
            <div className={`absolute top-0 w-8 h-8 bg-brand-bg border-4 border-brand-cyan rounded-full z-10 
              ${idx % 2 === 0 ? '-left-4 md:-left-4' : '-left-4 md:-right-4 md:left-auto'}`} 
            />

            <div className="bg-[#111827]/70 backdrop-blur-xl p-8 rounded-3xl group hover:border-brand-cyan/30 border border-white/10 transition-all shadow-xl">
              <span className="text-brand-cyan font-bold mb-2 block">{exp.period}</span>
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">{exp.company}</h3>
              <div className="flex items-center gap-2 text-white font-bold mb-4 justify-start transition-colors">
                {exp.role}
              </div>
              <p className="text-gray-500 text-xs leading-relaxed">{exp.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
