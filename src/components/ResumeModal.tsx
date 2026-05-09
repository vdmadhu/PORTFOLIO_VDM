import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { X, Download, Printer, Mail, MapPin, Phone, Github, Linkedin, Calendar, GraduationCap, Briefcase, Award, Code, Database, Terminal } from "lucide-react";

export default function ResumeModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('open-resume', handleOpen);
    return () => window.removeEventListener('open-resume', handleOpen);
  }, []);

  const handlePrint = () => {
    window.print();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-brand-bg/95 backdrop-blur-md overflow-y-auto no-scrollbar"
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          className="w-full max-w-4xl bg-[#111827] border border-white/10 rounded-3xl shadow-2xl relative overflow-hidden flex flex-col my-auto"
        >
          {/* Header Controls */}
          <div className="flex items-center justify-between p-6 border-b border-white/5 bg-[#1F2937]/30 sticky top-0 z-20 backdrop-blur-md">
            <h2 className="text-xl font-bold font-display flex items-center gap-2">
              <Download className="w-5 h-5 text-brand-cyan" />
              Resume View
            </h2>
            <div className="flex items-center gap-3">
              <button 
                onClick={handlePrint}
                className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl transition-all text-xs font-bold uppercase tracking-wider"
              >
                <Printer className="w-4 h-4" />
                Print / Download
              </button>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 bg-white/5 hover:bg-red-500/20 hover:text-red-500 rounded-xl transition-all"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Resume Content */}
          <div className="p-8 md:p-12 space-y-12 overflow-y-auto max-h-[80vh] print:max-h-none print:p-0">
            {/* Header */}
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-black mb-2 font-display">MADHUMITHA V D</h1>
              <p className="text-brand-cyan font-bold tracking-widest uppercase text-sm mb-6">AI Engineer | Full Stack Developer | ML Research Enthusiast</p>
              
              <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
                <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-brand-cyan" /> vdmadhu05@gmail.com</div>
                <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-brand-cyan" /> +91 7550007409</div>
                <div className="flex items-center gap-2"><Github className="w-4 h-4 text-brand-cyan" /> MADHUMITHA013</div>
                <div className="flex items-center gap-2"><Linkedin className="w-4 h-4 text-brand-cyan" /> madhumitha-vd-2317b2272</div>
              </div>
            </div>

            {/* Summary */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold border-b border-brand-cyan/20 pb-1 flex items-center gap-2">
                <Terminal className="w-5 h-5 text-brand-cyan" /> Professional Summary
              </h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                I am a pre-final-year B.Tech student in AI and Data Science (CGPA: 8.76). Aspiring AI Engineer experienced in Machine Learning, NLP, and web application development. Skilled in building intelligent systems, data-driven solutions, and scalable applications. Passionate about applying AI and data science to solve real-world problems.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {/* Left Column */}
              <div className="md:col-span-2 space-y-12">
                {/* Experience */}
                <div className="space-y-6">
                  <h3 className="text-lg font-bold border-b border-brand-cyan/20 pb-1 flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-brand-cyan" /> Work Experience
                  </h3>
                  
                  <div className="space-y-8">
                    {[
                      {
                        role: "Full Stack Development Intern",
                        company: "Big-Si-Bucks Innovation Private Limited",
                        date: "Nov 2025 - Dec 2025",
                        points: ["Developed and maintained web applications using both front-end and back-end technologies.", "Worked with HTML, CSS, JavaScript, and backend frameworks to build responsive and user-friendly interfaces."]
                      },
                      {
                        role: "AI Engineer Intern",
                        company: "Transformative Learning with TechSaksham – Edunet Foundations",
                        date: "Feb 2025 - Mar 2025",
                        points: ["Developed an AI-powered resume screening and ranking system using NLP techniques to analyze resumes.", "The system matches candidates with job descriptions and automates efficient shortlisting."]
                      },
                      {
                        role: "Data Analyst Intern",
                        company: "Vebbox Software Solutions, Chennai",
                        date: "Aug 2024 - Feb 2025",
                        points: ["Conducted data analysis and reporting to support business decision-making.", "Built dashboards and visualizations using Power BI and SQL for data-driven insights."]
                      },
                      {
                        role: "Data Science Intern",
                        company: "Pumo Technologies, Chennai",
                        date: "May 2024 - June 2024",
                        points: ["Developed data-driven solutions using Python, SQL, and machine learning techniques.", "Worked on data preprocessing, visualization, and predictive modeling for business insights."]
                      }
                    ].map((job, idx) => (
                      <div key={idx} className="space-y-2">
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <h4 className="font-bold text-white group-hover:text-brand-cyan transition-colors">{job.role}</h4>
                            <p className="text-brand-cyan/80 text-xs font-semibold">{job.company}</p>
                          </div>
                          <span className="text-xs text-gray-500 whitespace-nowrap">{job.date}</span>
                        </div>
                        <ul className="list-disc list-inside text-xs text-gray-400 space-y-1 pl-2">
                          {job.points.map((p, i) => <li key={i}>{p}</li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Projects Highlights */}
                <div className="space-y-6">
                  <h3 className="text-lg font-bold border-b border-brand-cyan/20 pb-1 flex items-center gap-2">
                     <Code className="w-5 h-5 text-brand-cyan" /> Key Projects
                  </h3>
                  <div className="grid grid-cols-1 gap-4">
                    {[
                      { title: "LLM Semantic Retrieval (RAG)", desc: "Built fully local RAG pipeline for context-aware document processing." },
                      { title: "GeoRescue Drone (GRD)", desc: "Autonomous disaster response via UWB, thermal, and geospatial AI." },
                      { title: "Climate Resilient AG (CRAE)", desc: "ML-based crop prediction and climate-resilient farming enhancements." }
                    ].map((p, i) => (
                      <div key={i} className="p-4 bg-white/5 rounded-xl border border-white/5">
                        <h4 className="font-bold text-sm mb-1">{p.title}</h4>
                        <p className="text-[11px] text-gray-500">{p.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-12">
                {/* Skills */}
                <div className="space-y-6">
                  <h3 className="text-lg font-bold border-b border-brand-cyan/20 pb-1 flex items-center gap-2">
                    <Database className="w-5 h-5 text-brand-cyan" /> Skills
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest mb-2">Languages</p>
                      <div className="flex flex-wrap gap-1">
                        {["Python", "Java", "C"].map(s => <span key={s} className="px-2 py-0.5 bg-white/5 rounded text-[10px] text-gray-400">{s}</span>)}
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest mb-2">Frontend</p>
                      <div className="flex flex-wrap gap-1">
                        {["HTML", "CSS", "JS", "React JS", "Next JS", "Tailwind"].map(s => <span key={s} className="px-2 py-0.5 bg-white/5 rounded text-[10px] text-gray-400">{s}</span>)}
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest mb-2">Tools</p>
                      <div className="flex flex-wrap gap-1">
                        {["Git", "Docker", "Google Colab", "Jupyter Notebook"].map(s => <span key={s} className="px-2 py-0.5 bg-white/5 rounded text-[10px] text-gray-400">{s}</span>)}
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest mb-2">Backend</p>
                      <div className="flex flex-wrap gap-1">
                        {["Node.js", "Express.js", "Flask", "FastAPI"].map(s => <span key={s} className="px-2 py-0.5 bg-white/5 rounded text-[10px] text-gray-400">{s}</span>)}
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest mb-2">Databases</p>
                      <div className="flex flex-wrap gap-1">
                        {["PostgreSQL", "MongoDB"].map(s => <span key={s} className="px-2 py-0.5 bg-white/5 rounded text-[10px] text-gray-400">{s}</span>)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Education */}
                <div className="space-y-6">
                  <h3 className="text-lg font-bold border-b border-brand-cyan/20 pb-1 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-brand-cyan" /> Education
                  </h3>
                  <div className="space-y-2">
                    <h4 className="text-sm font-bold">B.Tech in AI & Data Science</h4>
                    <p className="text-xs text-gray-400">Sri Sairam Institute of Technology</p>
                    <p className="text-xs text-brand-cyan">CGPA: 8.76 / 10</p>
                    <p className="text-[10px] text-gray-500">2026 Graduating</p>
                  </div>
                </div>

                {/* Awards */}
                <div className="space-y-6">
                  <h3 className="text-lg font-bold border-b border-brand-cyan/20 pb-1 flex items-center gap-2">
                    <Award className="w-5 h-5 text-brand-cyan" /> Recognition
                  </h3>
                  <ul className="space-y-4">
                    <li className="space-y-1">
                      <p className="text-xs font-bold">IEEE YESIST12 Grand Finale</p>
                      <p className="text-[10px] text-gray-500 italic">Malaysia Stage, 2025</p>
                    </li>
                    <li className="space-y-1">
                      <p className="text-xs font-bold">NPTEL STAR</p>
                      <p className="text-[10px] text-gray-500 italic">Consistently Top Performer</p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          
          {/* Footer Decoration */}
          <div className="h-2 bg-gradient-to-r from-brand-cyan via-brand-purple to-brand-cyan w-full" />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
