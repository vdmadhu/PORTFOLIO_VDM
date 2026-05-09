/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import Background from "./components/Background";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Achievements from "./components/Achievements";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import ResumeModal from "./components/ResumeModal";

export default function App() {
  return (
    <div className="relative min-h-screen">
      <Background />
      <Navbar />
      <ResumeModal />
      
      <main className="relative z-10 pb-32">
        <Hero />
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="container mx-auto"
        >
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Achievements />
          <Certifications />
          <Contact />
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-12 border-t border-white/5 text-center text-gray-500 text-sm">
        <p>© 2026 MADHUMITHA VD. Built with Passion & AI.</p>
        <div className="flex items-center justify-center gap-4 mt-4">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan" />
          <span>Available for collaborations</span>
          <span className="w-1.5 h-1.5 rounded-full bg-brand-purple" />
        </div>
      </footer>
    </div>
  );
}
