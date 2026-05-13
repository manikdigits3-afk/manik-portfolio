"use client";

import { motion } from "framer-motion";
import { Lightbulb, DollarSign, PenTool, Zap, Search, PieChart } from "lucide-react";

const reasons = [
  { icon: Lightbulb, title: "Creative Strategy", desc: "Out-of-the-box thinking tailored to your unique brand voice." },
  { icon: DollarSign, title: "ROI-Focused", desc: "Every campaign is optimized to maximize your return on investment." },
  { icon: PenTool, title: "Modern Branding", desc: "Aesthetic, premium, and futuristic visual identities." },
  { icon: Zap, title: "Fast Communication", desc: "Always available, agile, and ready to adapt to market trends." },
  { icon: Search, title: "SEO Expertise", desc: "Deep understanding of algorithms to put you on page one." },
  { icon: PieChart, title: "Conversion-Driven", desc: "Data-backed decisions that turn clicks into loyal customers." },
];

export default function WhyChooseMe() {
  return (
    <section className="py-20 md:py-32 bg-[#0a0a0a] relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[200px] md:h-[310px] w-[200px] md:w-[310px] rounded-full bg-brand-blue opacity-20 blur-[80px] md:blur-[100px]"></div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16 md:mb-20 max-w-3xl mx-auto">
          <h2 className="text-xs md:text-sm text-brand-blue uppercase tracking-widest font-bold mb-3 md:mb-4">The Advantage</h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-4 md:mb-6">
            Why Choose <span className="gradient-text">Me?</span>
          </h3>
          <p className="text-gray-400 text-sm sm:text-base">
            I don&apos;t just run ads; I build scalable digital ecosystems. Here&apos;s what makes my approach different.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-dark p-8 rounded-2xl border border-white/5 hover:border-brand-blue/50 transition-colors group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-brand-blue/20 to-brand-purple/20 rounded-bl-full -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 text-brand-blue group-hover:scale-110 group-hover:bg-brand-blue group-hover:text-black transition-all duration-300">
                <reason.icon size={24} />
              </div>
              <h4 className="text-xl font-bold font-heading mb-3 text-white">{reason.title}</h4>
              <p className="text-gray-400 text-sm leading-relaxed">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
