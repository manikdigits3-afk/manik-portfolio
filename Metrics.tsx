"use client";

import { motion } from "framer-motion";
import { TrendingUp, Users, Search, Target } from "lucide-react";

const metrics = [
  { label: "Organic Reach Growth", value: "+250%", icon: Users, color: "bg-brand-blue" },
  { label: "Engagement Rate", value: "8.5%", icon: TrendingUp, color: "bg-brand-purple" },
  { label: "Avg. SEO Ranking", value: "Top 3", icon: Search, color: "bg-green-500" },
  { label: "Ad Campaign ROI", value: "3.2x", icon: Target, color: "bg-orange-500" },
];

const bars = [
  { month: "Jan", height: "40%" },
  { month: "Feb", height: "55%" },
  { month: "Mar", height: "45%" },
  { month: "Apr", height: "70%" },
  { month: "May", height: "85%" },
  { month: "Jun", height: "100%" },
];

export default function Metrics() {
  return (
    <section className="py-20 md:py-32 bg-[#0a0a0a] relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          
          {/* Text Content */}
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <h2 className="text-xs md:text-sm text-brand-blue uppercase tracking-widest font-bold mb-3 md:mb-4">Data-Driven Results</h2>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-4 md:mb-6">
              Metrics That <span className="gradient-text">Matter</span>
            </h3>
            <p className="text-gray-400 mb-8 md:mb-10 text-sm sm:text-base md:text-lg">
              I believe in transparent reporting and measurable growth. By leveraging analytics and continuous optimization, I consistently deliver impressive results across all digital channels.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              {metrics.map((metric, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-dark p-4 sm:p-6 rounded-2xl border border-white/5"
                >
                  <div className="flex items-center justify-center lg:justify-start gap-4 mb-3 md:mb-4">
                    <div className={`w-8 h-8 md:w-10 md:h-10 rounded-lg flex items-center justify-center bg-white/5`}>
                      <metric.icon className="w-4 h-4 md:w-5 md:h-5 text-white" />
                    </div>
                  </div>
                  <p className="text-2xl sm:text-3xl font-bold font-heading text-white mb-1">{metric.value}</p>
                  <p className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-wider font-medium">{metric.label}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Chart Graphic */}
          <div className="lg:w-1/2 w-full">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-3xl border border-white/10 relative overflow-hidden box-glow"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/20 rounded-full blur-[80px]" />
              
              <div className="flex justify-between items-center mb-8 relative z-10">
                <div>
                  <h4 className="text-white font-bold font-heading text-xl">Overall Growth</h4>
                  <p className="text-sm text-gray-400">First 6 Months</p>
                </div>
                <div className="px-4 py-1 rounded-full bg-brand-blue/20 text-brand-blue text-sm font-semibold">
                  +185%
                </div>
              </div>

              {/* Bar Chart */}
              <div className="h-64 flex items-end justify-between gap-2 md:gap-6 relative z-10 border-b border-white/10 pb-4">
                {bars.map((bar, idx) => (
                  <div key={idx} className="flex flex-col items-center flex-1 group">
                    <motion.div 
                      initial={{ height: 0 }}
                      whileInView={{ height: bar.height }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: idx * 0.1, ease: "easeOut" }}
                      className="w-full bg-white/10 rounded-t-sm group-hover:bg-gradient-to-t group-hover:from-brand-blue group-hover:to-brand-purple transition-colors relative"
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white text-black text-xs font-bold py-1 px-2 rounded">
                        {bar.height}
                      </div>
                    </motion.div>
                    <span className="text-xs text-gray-500 mt-4">{bar.month}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
