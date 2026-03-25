import { motion } from "motion/react";
import { ArrowRight, Zap, Globe, BarChart3 } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-32 pb-20 px-6 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-blue/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full animate-pulse delay-700" />
      </div>

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass border-white/10 text-brand-blue text-xs font-bold uppercase tracking-widest mb-8"
          >
            <Zap size={14} />
            <span>Digital Solutions & Automation Expert</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[0.9] mb-8 tracking-tighter">
            Build <span className="text-gradient">Smarter.</span><br />
            Automate <span className="text-gradient">Everything.</span>
          </h1>

          <p className="text-lg md:text-xl text-white/60 max-w-xl mb-10 leading-relaxed">
            I craft high-converting digital experiences and intelligent workflow solutions 
            designed for businesses ready to scale. Transform your complex processes 
            into seamless growth engines.
          </p>

          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <a href="#portfolio" className="btn-primary group w-full sm:w-auto">
              <span>View Portfolio</span>
              <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#contact" className="btn-secondary w-full sm:w-auto">
              Work With Me
            </a>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 border-t border-white/10 pt-8">
            <div>
              <div className="text-2xl font-display font-bold text-white mb-1">50+</div>
              <div className="text-xs text-white/40 uppercase tracking-widest">Projects Completed</div>
            </div>
            <div>
              <div className="text-2xl font-display font-bold text-white mb-1">98%</div>
              <div className="text-xs text-white/40 uppercase tracking-widest">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-2xl font-display font-bold text-white mb-1">24/7</div>
              <div className="text-xs text-white/40 uppercase tracking-widest">Automation Support</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="relative hidden lg:block"
        >
          <div className="relative z-10 glass p-4 rounded-3xl border-white/20 shadow-2xl">
            <img 
              src="https://picsum.photos/seed/tech-dashboard/800/1000" 
              alt="Dashboard Preview" 
              className="rounded-2xl w-full h-auto object-cover"
              referrerPolicy="no-referrer"
            />
            
            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 glass p-6 rounded-2xl border-white/20 shadow-xl"
            >
              <BarChart3 size={32} className="text-brand-blue mb-2" />
              <div className="text-sm font-bold">+124% Conversion</div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-10 -left-10 glass p-6 rounded-2xl border-white/20 shadow-xl"
            >
              <Globe size={32} className="text-blue-400 mb-2" />
              <div className="text-sm font-bold">Global Reach</div>
            </motion.div>
          </div>
          
          {/* Decorative Ring */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-white/5 rounded-full -z-10" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-white/5 rounded-full -z-10" />
        </motion.div>
      </div>
    </section>
  );
}
