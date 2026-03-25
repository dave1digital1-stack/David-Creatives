import { motion } from "motion/react";
import { Layout, RefreshCw, Zap, Target, ArrowRight } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Website Design",
      icon: <Layout className="text-brand-blue" size={32} />,
      description: "Modern, responsive, and user-friendly websites tailored to your brand. I create digital experiences that build trust and drive engagement.",
      benefits: ["Custom UI/UX Design", "Responsive Layouts", "SEO Optimized Structure"],
    },
    {
      title: "Website Redesign",
      icon: <RefreshCw className="text-blue-400" size={32} />,
      description: "Transform outdated websites into high-converting digital assets. I focus on performance, user flow, and modern aesthetics.",
      benefits: ["Performance Audit", "Conversion Optimization", "Modern Visual Refresh"],
    },
    {
      title: "Workflow Automation",
      icon: <Zap className="text-yellow-400" size={32} />,
      description: "Automate repetitive tasks and integrate tools to save time and improve efficiency. I build systems that work while you sleep.",
      benefits: ["CRM Integration", "Task Automation", "Custom API Workflows"],
    },
    {
      title: "Sales Funnel Setup",
      icon: <Target className="text-red-400" size={32} />,
      description: "Conversion-focused landing pages and sales funnels designed to capture leads, nurture prospects, and turn visitors into customers.",
      benefits: ["Lead Gen Strategy", "High-Converting Copy", "Automated Follow-ups"],
    },
  ];

  return (
    <section id="services" className="py-32 px-6 bg-brand-dark relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 -z-10 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-blue text-xs font-bold uppercase tracking-widest mb-4"
          >
            What I Offer
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-bold tracking-tighter mb-6"
          >
            Solutions Designed <br />
            for <span className="text-gradient">Growth.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-white/60 leading-relaxed"
          >
            I provide a full suite of digital services to help your business scale 
            efficiently and effectively in the modern digital landscape.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group glass p-10 rounded-3xl border-white/10 hover:border-brand-blue/30 transition-all duration-300 relative overflow-hidden"
            >
              {/* Hover Glow */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-brand-blue/5 blur-[80px] group-hover:bg-brand-blue/10 transition-all duration-500" />

              <div className="mb-8 p-4 bg-white/5 rounded-2xl w-fit group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>

              <h3 className="text-3xl font-display font-bold mb-6 group-hover:text-brand-blue transition-colors">
                {service.title}
              </h3>

              <p className="text-lg text-white/50 mb-8 leading-relaxed">
                {service.description}
              </p>

              <div className="space-y-4 mb-10">
                {service.benefits.map(benefit => (
                  <div key={benefit} className="flex items-center space-x-3 text-sm font-medium text-white/70">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>

              <a href="#contact" className="flex items-center text-sm font-bold uppercase tracking-widest text-white/40 group-hover:text-brand-blue transition-colors">
                <span>Learn More</span>
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
