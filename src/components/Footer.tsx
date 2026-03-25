import { motion } from "motion/react";
import { Github, Twitter, Linkedin, Instagram, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-20 px-6 bg-brand-dark border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <div className="text-2xl font-display font-bold tracking-tighter">
              DAVID<span className="text-brand-blue">.</span>
            </div>
            <p className="text-sm text-white/40 leading-relaxed max-w-xs">
              Helping businesses grow with modern websites and smart automation 
              systems that save time and increase revenue.
            </p>
            <div className="flex items-center space-x-4">
              {[Twitter, Github, Linkedin, Instagram].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/40 hover:text-brand-blue hover:border-brand-blue/30 transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-8 text-white">Quick Links</h4>
            <ul className="space-y-4">
              {["Home", "About", "Portfolio", "Services", "Contact"].map(link => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-sm text-white/40 hover:text-brand-blue transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-8 text-white">Services</h4>
            <ul className="space-y-4">
              {["Website Design", "Website Redesign", "Workflow Automation", "Sales Funnel Setup"].map(service => (
                <li key={service}>
                  <a href="#services" className="text-sm text-white/40 hover:text-brand-blue transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-8 text-white">Newsletter</h4>
            <p className="text-sm text-white/40 mb-6 leading-relaxed">
              Subscribe to get the latest digital growth tips and automation hacks.
            </p>
            <div className="flex space-x-2">
              <input 
                type="email" 
                placeholder="Email" 
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-blue w-full"
              />
              <button className="bg-brand-blue text-brand-dark px-4 rounded-xl font-bold hover:scale-105 transition-transform">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-white/5">
          <div className="text-xs text-white/20 mb-4 md:mb-0">
            © 2026 David. All rights reserved. Designed with passion for digital excellence.
          </div>
          
          <button 
            onClick={scrollToTop}
            className="group flex items-center text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors"
          >
            <span className="mr-2">Back to Top</span>
            <div className="w-8 h-8 rounded-full glass flex items-center justify-center group-hover:-translate-y-1 transition-transform">
              <ArrowUp size={14} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
