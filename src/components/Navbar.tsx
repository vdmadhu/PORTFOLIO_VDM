import { Home, User, Code, Briefcase, Trophy, Mail, FileText } from "lucide-react";
import { motion } from "motion/react";

const navItems = [
  { id: "home", icon: Home, label: "Home" },
  { id: "about", icon: User, label: "About" },
  { id: "skills", icon: Code, label: "Skills" },
  { id: "projects", icon: Briefcase, label: "Projects" },
  { id: "experience", icon: Briefcase, label: "Experience" },
  { id: "achievements", icon: Trophy, label: "Achievements" },
  { id: "contact", icon: Mail, label: "Contact" },
];

export default function Navbar() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="glass flex items-center gap-1 p-2 rounded-2xl shadow-2xl"
      >
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className="group relative p-3 rounded-xl hover:bg-white/10 transition-all duration-300"
            aria-label={item.label}
          >
            <item.icon className="w-5 h-5 text-gray-400 group-hover:text-brand-cyan transition-colors" />
            
            {/* Tooltip */}
            <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-brand-card text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-white/10">
              {item.label}
            </span>
          </button>
        ))}
      </motion.div>
    </div>
  );
}
