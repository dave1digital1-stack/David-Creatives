import { motion } from "motion/react";
import { CheckCircle2, User, Award, Code2 } from "lucide-react";

export default function About() {
  const skills = [
    "Wix Studio Specialist",
    "Workflow Automation (Zapier/Make)",
    "Conversion Rate Optimization",
    "Sales Funnel Architecture",
    "CRM Integration & Setup",
    "Responsive Web Design",
    "Lead Generation Strategy",
    "Custom API Solutions",
  ];

  return (
    <section id="about" className="py-32 px-6 bg-brand-gray relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-blue/5 blur-[150px] -z-10" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden glass p-4 border-white/20 shadow-2xl">
            <img 
              src="https://picsum.photos/seed/david-profile/800/1000" 
              alt="David" 
              className="rounded-2xl w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Floating Stats */}
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 glass p-6 rounded-2xl border-white/20 shadow-xl"
          >
            <Award size={32} className="text-brand-blue mb-2" />
            <div className="text-sm font-bold">Award Winning Design</div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-10 -left-10 glass p-6 rounded-2xl border-white/20 shadow-xl"
          >
            <Code2 size={32} className="text-blue-400 mb-2" />
            <div className="text-sm font-bold">Clean Code Expert</div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center space-x-2 text-brand-blue text-xs font-bold uppercase tracking-widest mb-6">
            <User size={14} />
            <span>Meet David</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tighter mb-8">
            Crafting Digital <br />
            <span className="text-gradient">Experiences</span> that Matter.
          </h2>

          <p className="text-lg text-white/60 mb-8 leading-relaxed">
            I specialize in building custom digital solutions that drive real business results. 
            My approach combines creative design with technical automation to help 
            businesses grow, attract clients, and operate more efficiently.
          </p>

          <p className="text-lg text-white/60 mb-12 leading-relaxed">
            Whether you need a high-converting landing page or a complex workflow 
            automation system, I transform your vision into a powerful digital asset.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            {skills.map((skill) => (
              <div key={skill} className="flex items-center space-x-3 text-white/80">
                <CheckCircle2 size={18} className="text-brand-blue shrink-0" />
                <span className="text-sm font-medium">{skill}</span>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <a href="#contact" className="btn-primary">
              Let's Talk Strategy
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
