import { motion } from "motion/react";
import { ExternalLink, ArrowUpRight } from "lucide-react";

export default function Portfolio() {
  const projects = [
    {
      title: "E-Commerce Redesign",
      category: "Website Redesign & Optimization",
      description: "Transformed an outdated store into a high-converting digital asset with 40% better retention.",
      image: "https://picsum.photos/seed/ecommerce/800/600",
      tags: ["Wix Studio", "Conversion", "UX/UI"],
    },
    {
      title: "SaaS Workflow Automation",
      category: "Workflow Automation",
      description: "Integrated custom CRM solutions to automate repetitive tasks, saving 15+ hours weekly.",
      image: "https://picsum.photos/seed/automation/800/600",
      tags: ["Zapier", "CRM", "API"],
    },
    {
      title: "Lead Gen Sales Funnel",
      category: "Sales Funnel Setup",
      description: "Built a conversion-focused landing page designed to capture and nurture high-quality prospects.",
      image: "https://picsum.photos/seed/funnel/800/600",
      tags: ["Lead Gen", "Marketing", "Copywriting"],
    },
    {
      title: "Corporate Brand Identity",
      category: "Website Design",
      description: "Modern, responsive, and user-friendly website tailored to reflect a premium brand vision.",
      image: "https://picsum.photos/seed/corporate/800/600",
      tags: ["Branding", "Responsive", "Design"],
    },
    {
      title: "Real Estate CRM Integration",
      category: "Automation & CRM",
      description: "Streamlined lead management for a real estate firm with automated follow-ups and tracking.",
      image: "https://picsum.photos/seed/realestate/800/600",
      tags: ["Real Estate", "CRM", "Automation"],
    },
    {
      title: "Portfolio Showcase",
      category: "Website Design",
      description: "A minimalist, high-impact portfolio for a creative agency focused on visual storytelling.",
      image: "https://picsum.photos/seed/portfolio/800/600",
      tags: ["Minimalist", "Agency", "Creative"],
    },
  ];

  return (
    <section id="portfolio" className="py-32 px-6 bg-brand-dark">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <div className="text-brand-blue text-xs font-bold uppercase tracking-widest mb-4">Selected Work</div>
            <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tighter mb-6">
              Transforming Ideas into <br />
              Digital <span className="text-gradient">Masterpieces.</span>
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mt-8 md:mt-0"
          >
            <a href="#contact" className="group flex items-center text-white/60 hover:text-white transition-colors">
              <span className="text-sm font-bold uppercase tracking-widest mr-2">Start a Project</span>
              <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl mb-6 glass border-white/10">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-16 h-16 bg-brand-blue text-brand-dark rounded-full flex items-center justify-center scale-0 group-hover:scale-100 transition-transform duration-500 delay-100">
                    <ExternalLink size={24} />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded bg-white/5 text-white/40">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-display font-bold group-hover:text-brand-blue transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-white/50 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
