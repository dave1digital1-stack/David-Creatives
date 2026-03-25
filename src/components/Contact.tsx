import { motion } from "motion/react";
import { Mail, MessageSquare, Send, Phone, MapPin } from "lucide-react";
import { useState, FormEvent } from "react";

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({ name: "", email: "", message: "" });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-32 px-6 bg-brand-gray relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-brand-blue/5 blur-[150px] -z-10" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-brand-blue text-xs font-bold uppercase tracking-widest mb-4">Get in Touch</div>
          <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tighter mb-8">
            Let's Build Something <br />
            <span className="text-gradient">Exceptional.</span>
          </h2>
          <p className="text-lg text-white/60 mb-12 leading-relaxed">
            Ready to scale your business with modern digital solutions? 
            Contact me today for a free audit and strategy session.
          </p>

          <div className="space-y-8">
            <div className="flex items-center space-x-6">
              <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-brand-blue border-white/10">
                <Mail size={24} />
              </div>
              <div>
                <div className="text-xs text-white/40 uppercase tracking-widest mb-1">Email Me</div>
                <div className="text-lg font-bold">davidumardeveloper@gmail.com</div>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-blue-400 border-white/10">
                <MessageSquare size={24} />
              </div>
              <div>
                <div className="text-xs text-white/40 uppercase tracking-widest mb-1">WhatsApp</div>
                <div className="text-lg font-bold">+1 6042832118</div>
                <div className="text-lg font-bold">+63 968 600 7687</div>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-brand-blue border-white/10">
                <MapPin size={24} />
              </div>
              <div>
                <div className="text-xs text-white/40 uppercase tracking-widest mb-1">Location</div>
                <div className="text-lg font-bold">Remote / Global</div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass p-10 rounded-3xl border-white/20 shadow-2xl"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Full Name</label>
              <input 
                type="text" 
                required
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                placeholder="John Doe" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-blue transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Email Address</label>
              <input 
                type="email" 
                required
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                placeholder="john@example.com" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-blue transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Message</label>
              <textarea 
                required
                rows={5}
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                placeholder="Tell me about your project..." 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-blue transition-colors resize-none"
              />
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className={`w-full py-5 rounded-2xl font-bold text-lg flex items-center justify-center space-x-2 transition-all duration-300 ${
                isSuccess ? "bg-green-500 text-white" : "bg-brand-blue text-brand-dark hover:scale-[1.02]"
              }`}
            >
              {isSubmitting ? (
                <div className="w-6 h-6 border-2 border-brand-dark/20 border-t-brand-dark rounded-full animate-spin" />
              ) : isSuccess ? (
                <>
                  <span>Message Sent!</span>
                  <Send size={20} />
                </>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send size={20} />
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
