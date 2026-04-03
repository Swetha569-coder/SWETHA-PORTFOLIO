import { motion } from "framer-motion";
import { Send, Mail, MapPin } from "lucide-react";
import React, { useState } from "react";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      alert("Message sent successfully (Simulation).");
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Get In <span className="neon-text-blue text-neon-blue">Touch</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Have a project in mind or just want to say hi? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-8"
          >
            <div className="glass p-8 rounded-2xl border border-white/5 relative overflow-hidden group hover:border-white/10 transition-colors">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-neon-purple/30 transition-all duration-300">
              <Mail className="w-6 h-6 text-neon-purple mt-1" />
              <div>
                <h3 className="text-white font-medium mb-1">Email</h3>
                <a href="mailto:swethachandrashekaran2026@gmail.com" className="text-neon-purple hover:text-white transition-colors">
                  swethachandrashekaran2026@gmail.com
                </a>
              </div>
            </div>
            </div>
            
            <div className="glass p-8 rounded-2xl border border-white/5 relative overflow-hidden group hover:border-white/10 transition-colors">
              <div className="absolute top-0 right-0 w-32 h-32 bg-neon-blue/10 rounded-full blur-[50px]" />
              <MapPin className="w-8 h-8 text-neon-blue mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Location</h3>
              <p className="text-gray-400 mb-4">Available for remote opportunities.</p>
              <span className="text-neon-blue">Vellore, Tamil Nadu, India</span>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="glass p-8 rounded-2xl border border-white/5 flex flex-col gap-6 relative overflow-hidden">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-neon-green/5 rounded-full blur-[100px] pointer-events-none" />
              
              <div className="flex flex-col gap-2 relative z-10">
                <label htmlFor="name" className="text-sm font-medium text-gray-300">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  required
                  className="w-full bg-dark-900/80 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-purple transition-colors focus:shadow-[0_0_10px_rgba(191,0,255,0.2)]"
                  placeholder="John Doe"
                />
              </div>

              <div className="flex flex-col gap-2 relative z-10">
                <label htmlFor="email" className="text-sm font-medium text-gray-300">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  required
                  className="w-full bg-dark-900/80 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-blue transition-colors focus:shadow-[0_0_10px_rgba(0,240,255,0.2)]"
                  placeholder="john@example.com"
                />
              </div>

              <div className="flex flex-col gap-2 relative z-10">
                <label htmlFor="message" className="text-sm font-medium text-gray-300">Message</label>
                <textarea 
                  id="message" 
                  required
                  rows={4}
                  className="w-full bg-dark-900/80 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-green transition-colors focus:shadow-[0_0_10px_rgba(0,255,0,0.2)] resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="relative z-10 w-full mt-2 bg-white text-dark-900 font-bold py-3.5 px-6 rounded-xl hover:bg-neon-purple hover:text-white transition-all duration-300 flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  "Sending..."
                ) : (
                  <>
                    Send Message
                    <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
