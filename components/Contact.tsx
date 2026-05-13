"use client";

import { motion } from "framer-motion";
import { Send, MapPin, Mail, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-32 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-[-10%] w-[80%] md:w-[50%] h-[50%] bg-brand-blue/10 rounded-full blur-[80px] md:blur-[120px]" />
        <div className="absolute top-[-10%] right-[-10%] w-[80%] md:w-[50%] h-[50%] bg-brand-purple/10 rounded-full blur-[80px] md:blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16 md:mb-20 max-w-3xl mx-auto">
          <h2 className="text-xs md:text-sm text-brand-blue uppercase tracking-widest font-bold mb-3 md:mb-4">Let&apos;s Connect</h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4 md:mb-6">
            Ready to <span className="gradient-text">Grow?</span>
          </h3>
          <p className="text-gray-400 text-sm md:text-lg">
            Let&apos;s discuss how we can elevate your digital presence and drive measurable results for your brand.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 md:gap-12 max-w-6xl mx-auto">
          {/* Contact Info & CTAs */}
          <div className="lg:w-1/3 space-y-6">
            <motion.a 
              href="https://wa.me/919025237447"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-5 p-6 glass-dark rounded-2xl border border-white/5 hover:border-green-500/50 hover:-translate-y-1 transition-all duration-300 group shadow-lg"
            >
              <div className="w-14 h-14 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-500 group-hover:bg-green-500 group-hover:text-white transition-colors">
                <MessageCircle size={28} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-1 font-semibold">WhatsApp Me</p>
                <p className="text-white font-bold text-lg">+91 9025237447</p>
              </div>
            </motion.a>

            <motion.a 
              href="mailto:manikdigits3@gmail.com"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex items-center gap-5 p-6 glass-dark rounded-2xl border border-white/5 hover:border-brand-blue/50 hover:-translate-y-1 transition-all duration-300 group shadow-lg"
            >
              <div className="w-14 h-14 rounded-2xl bg-brand-blue/10 flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-black transition-colors">
                <Mail size={28} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-1 font-semibold">Email Me</p>
                <p className="text-white font-bold text-lg">manikdigits3@gmail.com</p>
              </div>
            </motion.a>

            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-5 p-6 glass-dark rounded-2xl border border-white/5 hover:border-brand-purple/50 hover:-translate-y-1 transition-all duration-300 group shadow-lg"
            >
              <div className="w-14 h-14 rounded-2xl bg-brand-purple/10 flex items-center justify-center text-brand-purple group-hover:bg-brand-purple group-hover:text-white transition-colors">
                <MapPin size={28} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-1 font-semibold">Location</p>
                <p className="text-white font-bold text-lg">Tamil Nadu, India</p>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:w-2/3 glass p-6 sm:p-8 md:p-12 rounded-3xl md:rounded-[2rem] border border-white/10 relative overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.5)]"
          >
            <div className="absolute top-0 right-0 w-32 md:w-40 h-32 md:h-40 bg-brand-blue/20 rounded-bl-full blur-[40px] md:blur-[60px] -z-10" />
            
            <form className="space-y-6 md:space-y-8 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <div className="relative group">
                  <input type="text" id="name" className="w-full bg-transparent border-b-2 border-white/10 py-2.5 md:py-3 text-white focus:outline-none focus:border-brand-blue transition-colors peer text-sm md:text-base" placeholder=" " required />
                  <label htmlFor="name" className="absolute left-0 top-3 text-gray-500 text-xs md:text-sm transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:md:text-xs peer-focus:text-brand-blue peer-valid:-top-4 peer-valid:text-[10px] peer-valid:md:text-xs peer-valid:text-gray-400 cursor-text uppercase tracking-wider font-semibold">Full Name</label>
                </div>
                <div className="relative group">
                  <input type="email" id="email" className="w-full bg-transparent border-b-2 border-white/10 py-2.5 md:py-3 text-white focus:outline-none focus:border-brand-blue transition-colors peer text-sm md:text-base" placeholder=" " required />
                  <label htmlFor="email" className="absolute left-0 top-3 text-gray-500 text-xs md:text-sm transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:md:text-xs peer-focus:text-brand-blue peer-valid:-top-4 peer-valid:text-[10px] peer-valid:md:text-xs peer-valid:text-gray-400 cursor-text uppercase tracking-wider font-semibold">Email Address</label>
                </div>
              </div>
              
              <div className="relative group">
                <input type="text" id="subject" className="w-full bg-transparent border-b-2 border-white/10 py-2.5 md:py-3 text-white focus:outline-none focus:border-brand-blue transition-colors peer text-sm md:text-base" placeholder=" " required />
                <label htmlFor="subject" className="absolute left-0 top-3 text-gray-500 text-xs md:text-sm transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:md:text-xs peer-focus:text-brand-blue peer-valid:-top-4 peer-valid:text-[10px] peer-valid:md:text-xs peer-valid:text-gray-400 cursor-text uppercase tracking-wider font-semibold">Project Subject</label>
              </div>

              <div className="relative group pt-4">
                <textarea id="message" rows={4} className="w-full bg-transparent border-b-2 border-white/10 py-2.5 md:py-3 text-white focus:outline-none focus:border-brand-blue transition-colors peer resize-none text-sm md:text-base" placeholder=" " required></textarea>
                <label htmlFor="message" className="absolute left-0 top-3 text-gray-500 text-xs md:text-sm transition-all peer-focus:-top-6 peer-focus:text-[10px] peer-focus:md:text-xs peer-focus:text-brand-blue peer-valid:-top-6 peer-valid:text-[10px] peer-valid:md:text-xs peer-valid:text-gray-400 cursor-text uppercase tracking-wider font-semibold">Your Message</label>
              </div>

              <button type="submit" className="group relative w-full overflow-hidden rounded-full p-[1px] mt-4">
                <span className="absolute inset-0 bg-gradient-to-r from-brand-blue to-brand-purple rounded-full opacity-70 group-hover:opacity-100 transition-opacity duration-500"></span>
                <div className="relative bg-brand-black px-6 md:px-8 py-4 md:py-5 rounded-full flex items-center justify-center gap-3 group-hover:bg-transparent transition-colors duration-500">
                  <span className="text-white font-bold tracking-widest uppercase text-xs md:text-sm">Send Message</span>
                  <Send className="w-4 h-4 md:w-[18px] md:h-[18px] text-white group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
