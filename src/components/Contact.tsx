import { motion } from "motion/react";
import { Mail, Github, Linkedin, FileText, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="bg-[#111827]/70 backdrop-blur-xl p-8 md:p-16 rounded-[40px] border border-white/10 relative overflow-hidden shadow-2xl">
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-brand-cyan/10 blur-[100px] -z-10" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-purple/10 blur-[100px] -z-10" />

        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/2">
            <span className="text-brand-cyan uppercase tracking-widest text-sm font-bold mb-4 block">Get in touch</span>
            <h2 className="text-4xl md:text-6xl font-bold font-display mb-8">Let's build something <br /> amazing together.</h2>
            
            <p className="text-gray-400 text-lg mb-12 max-w-md leading-relaxed">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>

            <div className="space-y-6">
              <a href="mailto:vdmadhu05@gmail.com" className="flex items-center gap-4 text-gray-300 hover:text-brand-cyan transition-colors group">
                <div className="w-12 h-12 bg-white/5 backdrop-blur-md rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform border border-white/10">
                  <Mail className="w-5 h-5 text-brand-cyan" />
                </div>
                <span className="text-lg font-medium">vdmadhu05@gmail.com</span>
              </a>
              <div className="flex gap-4 pt-4">
                {[
                  { icon: Github, link: "https://github.com/MADHUMITHA013" },
                  { icon: Linkedin, link: "https://www.linkedin.com/in/madhumitha-vd-2317b2272" },
                  { icon: FileText, link: "#" }
                ].map((social, i) => (
                  <a 
                    key={i} 
                    href={social.link} 
                    target={social.link !== "#" ? "_blank" : undefined}
                    rel={social.link !== "#" ? "noopener noreferrer" : undefined}
                    className="w-14 h-14 bg-white/5 backdrop-blur-md rounded-2xl flex items-center justify-center hover:scale-110 hover:border-brand-cyan/50 hover:bg-brand-cyan/10 transition-all border border-white/10 shadow-lg"
                  >
                    <social.icon className="w-6 h-6" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:w-1/2">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-brand-cyan/50 transition-all placeholder:text-gray-700 text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Email</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-brand-cyan/50 transition-all placeholder:text-gray-700 text-sm"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Message</label>
                <textarea 
                  rows={5} 
                  placeholder="Tell me about your project..."
                  className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-brand-cyan/50 transition-all placeholder:text-gray-700 resize-none text-sm"
                />
              </div>
              <button 
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-brand-cyan to-brand-cyan px-2 rounded-2xl text-brand-bg font-bold uppercase tracking-widest shadow-lg shadow-brand-cyan/20 hover:opacity-90 transition-all transform hover:scale-[1.01]"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
