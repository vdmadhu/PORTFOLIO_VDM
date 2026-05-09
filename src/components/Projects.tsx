import { motion } from "motion/react";
import { Github, ExternalLink, FileText, Info, Layers, Presentation } from "lucide-react";

const projects = [
  {
    title: "Local LLM Semantic Retrieval (RAG)",
    desc: "A powerful retrieval system powered by local LLMs, enabling semantic search and document understanding without cloud dependencies.",
    tags: ["Python", "FastAPI", "LlamaIndex", "VectorDB"],
    links: { github: "#", demo: "#", doc: "#" }
  },
  {
    title: "AI Resume Screening & Ranking",
    desc: "Designed an AI system to screen and rank resumes based on job requirements, improving hiring efficiency.",
    tags: ["AI", "ML", "Hiring", "NLP", "React", "Flask", "Scikit-Learn"],
    links: { github: "#", demo: "#", arch: "#" }
  },
  {
    title: "Dominant Color Analysis from Image",
    desc: "Applied K-means clustering to extract meaningful color palettes from images - a surprisingly practical tool for e-commerce cataloguing and design workflows.",
    tags: ["Clustering", "Image Processing", "Computer Vision", "Python", "OpenCV"],
    links: { github: "#", demo: "#" }
  },
  {
    title: "CRAE (Climate Agricultural Enhancement)",
    desc: "A climate-resilient solution aimed at boosting agricultural productivity using environmental data and predictive modeling.",
    tags: ["Climate", "Agriculture", "ML", "IoT", "Data Science"],
    links: { research: "#", github: "#", presentation: "#" }
  },
  {
    title: "GeoRescue Drone (GRD)",
    desc: "Rescue-focused drone system designed for rapid location and assistance in disaster scenarios using real-time spatial analysis.",
    tags: ["Disaster Response", "Robotics", "AI", "Embedded", "Geospatial"],
    links: { research: "#", arch: "#", doc: "#" }
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-brand-purple uppercase tracking-widest text-sm font-bold mb-4 block">Work Highlights</span>
        <h2 className="text-4xl md:text-5xl font-bold font-display">Featured Projects</h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="bg-[#111827]/70 backdrop-blur-xl flex flex-col rounded-[32px] overflow-hidden group hover:border-brand-cyan/30 border border-white/10 transition-all duration-500 shadow-2xl"
          >
            <div className="h-48 bg-gradient-to-b from-[#111827] to-[#0d121c] relative overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 bg-brand-cyan/5 opacity-50 group-hover:opacity-100 transition-opacity" />
              <Layers className="w-16 h-16 text-brand-cyan/20 group-hover:scale-110 transition-transform duration-500" />
            </div>
            
            <div className="p-8 flex-1 flex flex-col">
              <h3 className="text-2xl font-bold mb-3 group-hover:text-brand-cyan transition-colors">{project.title}</h3>
              <p className="text-gray-500 text-xs mb-6 flex-1 line-clamp-3 leading-relaxed">{project.desc}</p>
              
              <div className="flex flex-wrap gap-1.5 mb-8">
                {project.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 bg-white/5 rounded text-[10px] uppercase font-mono tracking-wider text-gray-400 border border-white/5 group-hover:border-brand-cyan/20">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3 mt-auto">
                {project.links.github && (
                  <a 
                    href={project.links.github === "#" ? "https://github.com/MADHUMITHA013" : project.links.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-[10px] font-bold uppercase transition-all border border-white/5"
                  >
                    GitHub
                  </a>
                )}
                {project.links.demo && (
                  <a 
                    href={project.links.demo} 
                    target={project.links.demo !== "#" ? "_blank" : undefined}
                    rel={project.links.demo !== "#" ? "noopener noreferrer" : undefined}
                    className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-brand-cyan text-brand-bg hover:bg-brand-cyan/80 text-[10px] font-bold uppercase transition-all shadow-lg shadow-brand-cyan/20"
                  >
                    Live Demo
                  </a>
                )}
                {/* Fallback buttons if others exist */}
                {!project.links.demo && project.links.doc && (
                  <a 
                    href={project.links.doc} 
                    target={project.links.doc !== "#" ? "_blank" : undefined}
                    rel={project.links.doc !== "#" ? "noopener noreferrer" : undefined}
                    className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-[10px] font-bold uppercase transition-all border border-white/5"
                  >
                    Documentation
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
