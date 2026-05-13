"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { Share2, Image as ImageIcon, MapPin, MousePointerClick } from "lucide-react";

const services = [
  {
    icon: Share2,
    title: "Social Media Marketing",
    desc: "Building engaging social media strategies that increase reach, audience engagement, and brand awareness.",
    color: "from-blue-500 to-cyan-400"
  },
  {
    icon: ImageIcon,
    title: "Creative Poster Designing",
    desc: "Creating premium eye-catching posters and social media creatives designed for maximum attention and engagement.",
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: MapPin,
    title: "Local SEO",
    desc: "Improving local business visibility on Google to attract nearby customers and generate organic leads.",
    color: "from-emerald-400 to-teal-500"
  },
  {
    icon: MousePointerClick,
    title: "Google Ads Management",
    desc: "Running high-converting Google Ads campaigns focused on ROI, lead generation, and business growth.",
    color: "from-orange-400 to-red-500"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-32 relative bg-brand-black overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-full md:w-1/3 h-1/2 bg-brand-purple/5 rounded-full blur-[100px] md:blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full md:w-1/3 h-1/2 bg-brand-blue/5 rounded-full blur-[100px] md:blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16 md:mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs md:text-sm text-brand-purple uppercase tracking-widest font-bold mb-3 md:mb-4"
          >
            My Expertise
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold"
          >
            Premium Digital <br className="block sm:hidden" /><span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-pink-500">Services</span>
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-6xl mx-auto">
          {services.map((service, idx) => (
            <ServiceCard key={idx} service={service} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: { icon: React.ElementType, title: string, desc: string, color: string }, index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Calculate rotation (-10 to 10 degrees)
    const rotateXValue = ((y - centerY) / centerY) * -10;
    const rotateYValue = ((x - centerX) / centerX) * 10;
    
    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="perspective-1000 h-full"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX,
          rotateY,
          transformPerspective: 1000,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="relative h-full glass-dark p-10 rounded-3xl border border-white/5 overflow-hidden group hover:border-white/20 transition-colors shadow-lg"
      >
        {/* Glow Hover Effect */}
        <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
        
        <div className="relative z-10 flex flex-col h-full">
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 bg-gradient-to-br ${service.color} bg-opacity-10`}>
            <service.icon className="w-8 h-8 text-white group-hover:scale-110 transition-transform duration-300" />
          </div>
          
          <h4 className="text-2xl font-bold font-heading mb-4 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">
            {service.title}
          </h4>
          
          <p className="text-gray-400 leading-relaxed flex-grow font-sans">
            {service.desc}
          </p>

          <div className="mt-8 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white/50 group-hover:text-brand-blue transition-colors cursor-pointer w-fit">
            <span>Learn More</span>
            <div className="w-8 h-px bg-white/20 group-hover:bg-brand-blue transition-colors" />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
