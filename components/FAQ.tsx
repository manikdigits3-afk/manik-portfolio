"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "How can Social Media Marketing help my brand grow?",
    answer: "Social media marketing allows you to connect directly with your target audience, build brand loyalty, and drive traffic to your website. By using strategic, high-quality creatives and targeted community management, we can significantly increase your reach and engagement."
  },
  {
    question: "Why is Local SEO important for my business?",
    answer: "Local SEO ensures that your business appears in search results when potential customers in your area are looking for your products or services. It's crucial for driving foot traffic, increasing local visibility, and outperforming nearby competitors on Google Maps and Search."
  },
  {
    question: "How do Google Ads generate a high ROI?",
    answer: "Google Ads target users who are actively searching for what you offer, meaning they have high purchase intent. By optimizing ad copy, targeting the right keywords, and refining bids, I ensure you get the maximum number of quality leads for your budget, resulting in a strong ROI."
  },
  {
    question: "What makes your Premium Branding approach different?",
    answer: "My branding approach focuses on creating a cohesive, modern, and luxurious visual identity that resonates with your target audience. From typography and color palettes to cinematic visual storytelling, I build brands that stand out and command premium value in the market."
  },
  {
    question: "How long does it take to see measurable Business Growth?",
    answer: "While paid campaigns like Google Ads can generate immediate traffic and leads within the first week, organic strategies like SEO and social media community building typically show significant, compounding growth after 3 to 6 months. We focus on both short-term wins and long-term sustainability."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 md:py-32 bg-[#0a0a0a] relative">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-xs md:text-sm text-brand-blue uppercase tracking-widest font-bold mb-3 md:mb-4">Got Questions?</h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-4 md:mb-6">
            Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-white">Questions</span>
          </h3>
        </div>

        <div className="space-y-3 md:space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-dark border border-white/10 rounded-xl md:rounded-2xl overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between p-4 md:p-6 text-left focus:outline-none group hover:bg-white/5 transition-colors"
              >
                <span className={`text-base md:text-lg font-semibold font-heading transition-colors ${openIndex === idx ? "text-brand-blue" : "text-white group-hover:text-brand-blue"}`}>
                  {faq.question}
                </span>
                <div className={`flex-shrink-0 ml-4 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${openIndex === idx ? "bg-brand-blue text-black" : "bg-white/10 text-white group-hover:bg-brand-blue/20"}`}>
                  {openIndex === idx ? <Minus size={16} /> : <Plus size={16} />}
                </div>
              </button>

              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="p-6 pt-0 text-gray-400 leading-relaxed font-sans border-t border-white/5 mt-2 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
