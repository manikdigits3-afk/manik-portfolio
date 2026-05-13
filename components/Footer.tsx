"use client";

import { Camera, Briefcase, CodeXml, Video, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#050505] pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] md:w-[600px] h-[1px] bg-gradient-to-r from-transparent via-brand-blue to-transparent opacity-50" />
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-10 md:gap-16 mb-16 md:mb-20 text-center md:text-left">
          
          <div className="md:w-1/3 flex flex-col items-center md:items-start">
            <h4 className="text-2xl font-heading font-bold text-white mb-4">
              Manikandan <span className="text-brand-blue">R</span>
            </h4>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-6 md:mb-8 max-w-sm">
              &quot;Transforming Brands Through Creative Digital Marketing&quot;
            </p>
            <div className="flex justify-center md:justify-start gap-4">
              {[Camera, Briefcase, CodeXml, Video].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-brand-blue hover:text-black hover:border-brand-blue transition-all duration-300">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12">
            <div className="flex flex-col items-center md:items-start">
              <h5 className="text-white font-bold mb-6 text-sm md:text-base">Quick Links</h5>
              <ul className="space-y-3 md:space-y-4">
                {["Home", "About", "Services", "Portfolio", "Contact"].map((item) => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase()}`} className="text-gray-400 hover:text-brand-blue transition-colors text-xs md:text-sm">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="flex flex-col items-center md:items-start">
              <h5 className="text-white font-bold mb-6 text-sm md:text-base">Services</h5>
              <ul className="space-y-3 md:space-y-4 text-center md:text-left">
                {["Social Media Marketing", "Creative Poster Designing", "Local SEO", "Google Ads Management"].map((item) => (
                  <li key={item}>
                    <a href="#services" className="text-gray-400 hover:text-brand-blue transition-colors text-xs md:text-sm">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5 gap-4">
          <p className="text-gray-500 text-[10px] md:text-xs">
            © {new Date().getFullYear()} Manikandan R. All rights reserved.
          </p>
          <button 
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
