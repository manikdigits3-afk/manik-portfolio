"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Target, TrendingUp, Search, PenTool, BarChart3 } from "lucide-react";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const features = [
  { icon: Target, title: "Creative Marketing Strategies", desc: "Out-of-the-box campaigns tailored to your goals." },
  { icon: PenTool, title: "Premium Branding Approach", desc: "Aesthetic visuals that elevate your identity." },
  { icon: TrendingUp, title: "Modern Social Media Growth", desc: "Building engaged communities across platforms." },
  { icon: Search, title: "SEO-Focused Campaigns", desc: "Dominating search rankings for organic visibility." },
  { icon: BarChart3, title: "Conversion-Driven Ads", desc: "High ROI paid campaigns that generate leads." },
];

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate features
      gsap.fromTo(".feature-card",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".features-grid",
            start: "top 80%",
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={containerRef} className="py-20 md:py-32 relative z-10 bg-[#0a0a0a] overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-brand-blue/10 rounded-full blur-[100px] md:blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16 mb-16 md:mb-24">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="w-full sm:w-8/12 md:w-6/12 lg:w-5/12 relative flex justify-center perspective-1000 order-2 lg:order-1"
          >
            <div className="relative w-full max-w-[320px] md:max-w-[400px] aspect-[3/4] group">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue to-brand-purple rounded-3xl blur-[30px] md:blur-[50px] opacity-20 group-hover:opacity-40 transition-opacity duration-700" />
              <div className="relative z-10 w-full h-full rounded-3xl overflow-hidden border border-white/10 glass-dark group-hover:-rotate-2 transition-transform duration-700">
                <Image
                  src="/profile.jpg"
                  alt="Manikandan R"
                  fill
                  className="object-cover scale-105 group-hover:scale-100 transition-transform duration-700 mix-blend-luminosity hover:mix-blend-normal"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6 right-4 md:right-6">
                  <h4 className="text-xl md:text-2xl font-bold font-heading text-white mb-1">Manikandan R</h4>
                  <p className="text-brand-blue text-xs md:text-sm uppercase tracking-wider font-semibold">Tamil Nadu, India</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div style={{ y }} className="w-full lg:w-7/12 order-1 lg:order-2 text-center lg:text-left">
            <h2 className="text-xs md:text-sm text-brand-blue uppercase tracking-widest font-bold mb-3 md:mb-4">About Me</h2>
            <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 md:mb-8 leading-tight">
              Transforming Visions into <br className="hidden md:block"/>
              <span className="gradient-text">Digital Reality</span>
            </h3>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed font-sans mb-8 md:mb-10 text-justify sm:text-left">
              I&apos;m <span className="text-white font-medium">Manikandan R</span>, a passionate Creative Digital Marketing Strategist from Tamil Nadu focused on building strong digital presence for modern brands. I specialize in social media marketing, creative branding, local SEO, and Google Ads campaigns that help businesses increase visibility, engagement, and conversions.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 md:gap-y-4 text-left">
              {[
                "Creative Marketing Strategies",
                "Premium Branding Approach",
                "Modern Social Media Growth",
                "SEO-Focused Campaigns",
                "Conversion-Driven Ads"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-brand-blue shadow-[0_0_10px_rgba(0,240,255,0.8)] shrink-0" />
                  <span className="text-gray-300 text-xs md:text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6 features-grid pt-8 md:pt-10 border-t border-white/5">
          {features.map((feature, idx) => (
            <div key={idx} className="feature-card glass-dark p-6 rounded-2xl border border-white/5 hover:border-brand-blue/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-5 group-hover:bg-brand-blue/20 group-hover:scale-110 transition-all">
                <feature.icon className="w-5 h-5 text-brand-blue" />
              </div>
              <h4 className="text-lg font-bold mb-2 font-heading text-white leading-tight">{feature.title}</h4>
              <p className="text-gray-500 text-xs leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
