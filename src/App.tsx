import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Portfolio from "./components/Portfolio";
import About from "./components/About";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { motion, useScroll, useSpring } from "motion/react";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative selection:bg-brand-blue selection:text-brand-dark">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-brand-blue z-[60] origin-left"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main>
        <Hero />
        
        {/* Marquee Section for Social Proof */}
        <div className="py-12 bg-white/5 border-y border-white/5 overflow-hidden whitespace-nowrap">
          <motion.div 
            animate={{ x: [0, -1000] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="inline-flex items-center space-x-20"
          >
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center space-x-20">
                <span className="text-4xl md:text-6xl font-display font-bold text-white/10 uppercase tracking-tighter">Wix Studio Specialist</span>
                <span className="text-4xl md:text-6xl font-display font-bold text-brand-blue/20 uppercase tracking-tighter">Workflow Automation</span>
                <span className="text-4xl md:text-6xl font-display font-bold text-white/10 uppercase tracking-tighter">Conversion Focused</span>
                <span className="text-4xl md:text-6xl font-display font-bold text-brand-blue/20 uppercase tracking-tighter">Digital Strategy</span>
              </div>
            ))}
          </motion.div>
        </div>

        <Portfolio />
        <About />
        <Services />
        
        {/* Testimonials Section (Simplified) */}
        <section className="py-32 px-6 bg-brand-dark relative overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <div className="text-brand-blue text-xs font-bold uppercase tracking-widest mb-4">Testimonials</div>
              <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tighter">What Clients <span className="text-gradient">Say.</span></h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  text: "David was exceptional in helping me understand the necessary steps required to ensure our CRM and lead generation tools were fully functional. His strategic thinking truly stood out.",
                  author: "Tyleo93",
                  role: "CRM & Lead Gen Project",
                },
                {
                  text: "I recently had my website designed by David, and I couldn't be happier with the results. The site looks amazing, functions perfectly, and truly reflects my vision.",
                  author: "Williams",
                  role: "Business Owner",
                },
                {
                  text: "Working with David completely transformed our online presence. The new website looks modern, loads fast, and has already improved our inquiries significantly.",
                  author: "Small Business Owner",
                  role: "Entrepreneur",
                }
              ].map((testimonial, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass p-10 rounded-3xl border-white/10 relative"
                >
                  <div className="text-brand-blue text-4xl font-serif mb-6">"</div>
                  <p className="text-lg text-white/70 mb-8 leading-relaxed italic">
                    {testimonial.text}
                  </p>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center font-bold text-brand-blue">
                      {testimonial.author[0]}
                    </div>
                    <div>
                      <div className="font-bold">{testimonial.author}</div>
                      <div className="text-xs text-white/40 uppercase tracking-widest">{testimonial.role}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <Contact />
      </main>

      <Footer />
    </div>
  );
}
