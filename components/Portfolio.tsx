"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ExternalLink, X } from "lucide-react";

const categories = ["All", "Social Media Creatives", "Poster Designs", "Branding Projects", "SEO Results", "Google Ads Campaigns"];

const projects = [
  { id: 1, title: "TechNova Rebranding", category: "Branding Projects", img: "/portfolio.png", span: "md:col-span-2 md:row-span-2" },
  { id: 2, title: "Fitness App Launch", category: "Social Media Creatives", img: "/portfolio.png", span: "md:col-span-1 md:row-span-1" },
  { id: 3, title: "Local Cafe Growth", category: "SEO Results", img: "/portfolio.png", span: "md:col-span-1 md:row-span-1" },
  { id: 4, title: "Cyberpunk Event Poster", category: "Poster Designs", img: "/portfolio.png", span: "md:col-span-1 md:row-span-2" },
  { id: 5, title: "E-com ROAS Boost", category: "Google Ads Campaigns", img: "/portfolio.png", span: "md:col-span-1 md:row-span-1" },
  { id: 6, title: "Real Estate Social", category: "Social Media Creatives", img: "/portfolio.png", span: "md:col-span-2 md:row-span-1" },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<{ id: number; title: string; category: string; img: string; span: string } | null>(null);

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-20 md:py-32 bg-[#0a0a0a] relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-16 gap-6 md:gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-xs md:text-sm text-brand-blue uppercase tracking-widest font-bold mb-3 md:mb-4">Selected Work</h2>
            <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold">Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-white">Projects</span></h3>
          </div>
          
          <div className="flex flex-wrap gap-2 md:gap-3 max-w-2xl justify-center md:justify-end">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 md:px-5 py-1.5 md:py-2 rounded-full text-[10px] sm:text-xs font-medium transition-all duration-300 ${
                  activeCategory === cat 
                    ? "bg-brand-blue text-black shadow-[0_0_15px_rgba(0,240,255,0.5)]" 
                    : "glass hover:bg-white/10 text-gray-300 border border-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[250px] md:auto-rows-[300px]">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className={`relative rounded-3xl overflow-hidden group cursor-pointer border border-white/5 shadow-lg ${project.span}`}
                onClick={() => setSelectedProject(project)}
              >
                <Image
                  src={project.img}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-8 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="text-brand-blue text-xs font-semibold uppercase tracking-wider mb-2 block">{project.category}</span>
                  <h4 className="text-2xl font-bold text-white mb-4">{project.title}</h4>
                  <div className="w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-brand-blue hover:text-black transition-colors">
                    <ExternalLink size={18} />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox / Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 md:p-10"
          >
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-8 right-8 w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:bg-brand-blue hover:text-black hover:border-brand-blue transition-colors z-10 shadow-[0_0_20px_rgba(0,0,0,0.5)]"
            >
              <X />
            </button>
            
            <motion.div 
              initial={{ y: 50, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 50, opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="w-full max-w-6xl max-h-full overflow-y-auto glass-dark rounded-[2rem] border border-white/10 flex flex-col md:flex-row shadow-[0_0_50px_rgba(0,0,0,0.5)]"
            >
              <div className="w-full md:w-3/5 h-[400px] md:h-[600px] relative">
                <Image src={selectedProject.img} alt={selectedProject.title} fill className="object-cover" />
              </div>
              <div className="w-full md:w-2/5 p-10 flex flex-col justify-center">
                <span className="inline-block py-1 px-4 rounded-full glass text-brand-blue text-xs font-medium tracking-wider uppercase w-fit mb-6">
                  {selectedProject.category}
                </span>
                <h3 className="text-4xl font-heading font-bold mb-6 text-white">{selectedProject.title}</h3>
                <p className="text-gray-400 mb-8 leading-relaxed font-sans">
                  A comprehensive digital marketing campaign that increased brand awareness by 150% and generated a 3x ROI within the first quarter.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between border-b border-white/5 pb-4">
                    <span className="text-gray-500">Client</span>
                    <span className="text-white font-medium">Confidential</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-4">
                    <span className="text-gray-500">Timeline</span>
                    <span className="text-white font-medium">3 Months</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-4">
                    <span className="text-gray-500">Results</span>
                    <span className="text-brand-blue font-medium">+150% Growth</span>
                  </div>
                </div>
                <a href="#" className="w-full py-4 rounded-full bg-white text-black font-bold text-center hover:bg-brand-blue transition-colors">
                  View Live Project
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
