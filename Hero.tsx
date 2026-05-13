"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";
import { ArrowRight, CodeXml, Camera, Briefcase, Video } from "lucide-react";

const particles = [...Array(20)].map(() => ({
  opacity: Math.random() * 0.5,
  top1: Math.random() * 100 + "%",
  left1: Math.random() * 100 + "%",
  scale: Math.random() * 0.5 + 0.5,
  top2: Math.random() * 100 + "%",
  left2: Math.random() * 100 + "%",
  duration: Math.random() * 15 + 15
}));

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only run mouse parallax on desktop to save mobile performance
    if (window.innerWidth < 1024) return;

    const ctx = gsap.context(() => {
      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;
        const x = (clientX / window.innerWidth - 0.5) * 20;
        const y = (clientY / window.innerHeight - 0.5) * 20;

        gsap.to(".parallax-bg", {
          x: x * 2,
          y: y * 2,
          duration: 1,
          ease: "power2.out",
        });

        gsap.to(".parallax-img", {
          x: -x * 2,
          y: -y * 2,
          duration: 1.5,
          ease: "power2.out",
        });
      };

      window.addEventListener("mousemove", handleMouseMove);
      return () => window.removeEventListener("mousemove", handleMouseMove);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="home" 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16 md:py-20"
    >
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-brand-black" />
        <div className="parallax-bg absolute top-[0%] left-[0%] w-[80%] md:w-[40%] h-[60%] bg-brand-blue/15 rounded-full blur-[100px] md:blur-[150px] mix-blend-screen" />
        <div className="parallax-bg absolute bottom-[0%] right-[0%] w-[80%] md:w-[40%] h-[60%] bg-brand-purple/15 rounded-full blur-[100px] md:blur-[150px] mix-blend-screen" />
        
        {/* Floating Particles */}
        <div>
          {particles.map((p, i) => (
            <motion.div
              key={i}
              initial={{ 
                opacity: p.opacity, 
                top: p.top1,
                left: p.left1,
                scale: p.scale
              }}
              animate={{ 
                top: [null, p.top2],
                left: [null, p.left2]
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute w-1.5 h-1.5 bg-brand-blue rounded-full opacity-40 shadow-[0_0_10px_rgba(0,240,255,0.8)] hidden md:block"
            />
          ))}
        </div>
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-16">
        {/* Text Content */}
        <div ref={textRef} className="w-full lg:w-1/2 flex flex-col items-start space-y-6 md:space-y-8 mt-10 lg:mt-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="inline-block py-1.5 px-4 md:px-5 rounded-full border border-white/10 glass text-brand-blue text-xs md:text-sm font-medium uppercase tracking-widest shadow-[0_0_20px_rgba(0,240,255,0.1)]"
          >
            Creative Digital Marketing Strategist
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold leading-tight"
          >
            Helping Brands Grow with <br className="hidden sm:block" />
            <span className="gradient-text text-glow">Creative Digital</span> <br className="hidden sm:block" />
            Marketing
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="text-gray-300 text-base sm:text-lg lg:text-xl max-w-xl font-sans leading-relaxed"
          >
            I create high-converting digital marketing strategies, premium social media creatives, and result-driven campaigns to help businesses grow online.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="flex flex-col sm:flex-row flex-wrap gap-4 pt-2 w-full sm:w-auto"
          >
            <a href="#portfolio" className="group relative px-6 md:px-8 py-3 md:py-4 bg-white text-black font-semibold rounded-full overflow-hidden shadow-[0_0_30px_rgba(255,255,255,0.2)] text-center w-full sm:w-auto">
              <span className="relative z-10 flex items-center justify-center gap-2">
                View My Works <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-brand-blue to-brand-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </a>
            <a href="#contact" className="px-6 md:px-8 py-3 md:py-4 rounded-full glass border border-white/20 hover:bg-white/10 hover:border-brand-blue/50 transition-all duration-300 flex items-center justify-center gap-2 font-medium text-center w-full sm:w-auto">
              Contact Me
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.3 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 pt-6 md:pt-8 w-full"
          >
            <span className="text-xs md:text-sm text-gray-500 uppercase tracking-widest font-semibold">Follow Me</span>
            <div className="hidden sm:block w-12 h-px bg-white/20" />
            <div className="flex gap-4">
              {[Camera, Briefcase, CodeXml, Video].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-brand-blue hover:border-brand-blue hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all duration-300 hover:-translate-y-1">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Hero Image - Cinematic & Premium */}
        <motion.div
          ref={imageRef}
          initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
          className="w-full lg:w-1/2 relative flex justify-center parallax-img mt-8 lg:mt-0"
        >
          {/* Animated floating wrapper */}
          <motion.div
            animate={{ y: [-5, 5, -5] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-[280px] h-[320px] sm:w-[350px] sm:h-[400px] lg:w-[450px] lg:h-[550px] xl:w-[500px] xl:h-[600px] group flex items-center justify-center"
          >
            {/* Cinematic background glows */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue to-brand-purple rounded-full blur-[60px] md:blur-[100px] opacity-40 group-hover:opacity-60 transition-opacity duration-700 animate-pulse" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(circle,rgba(0,240,255,0.15)_0%,transparent_70%)] rounded-full blur-xl md:blur-2xl z-0" />
            
            {/* Image Container with mask blending */}
            <div className="relative z-10 w-full h-full rounded-3xl md:rounded-[2rem] overflow-hidden mix-blend-luminosity hover:mix-blend-normal transition-all duration-1000 shadow-[0_0_30px_rgba(0,0,0,0.8)] md:shadow-[0_0_50px_rgba(0,0,0,0.8)] border border-white/5">
              {/* Mask gradient to blend the bottom of the image into the background */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent z-20 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-l from-brand-black/30 via-transparent to-brand-black/30 z-20 pointer-events-none" />
              
              <Image
                src="/profile.jpg"
                alt="Manikandan R - Digital Marketing Strategist"
                fill
                className="object-cover object-top scale-105 group-hover:scale-100 transition-transform duration-1000 ease-out"
                priority
              />
            </div>

            {/* Glowing ring behind the image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full rounded-3xl md:rounded-[2rem] border border-brand-blue/30 shadow-[0_0_20px_rgba(0,240,255,0.2)] md:shadow-[0_0_40px_rgba(0,240,255,0.2)] -z-10 group-hover:rotate-3 transition-transform duration-1000" />

            {/* Floating Stats - Hidden on very small screens, visible on sm+ */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1.5 }}
              className="hidden sm:block absolute -right-4 md:-right-8 lg:-right-12 top-10 md:top-20 glass-dark p-3 md:p-5 rounded-xl md:rounded-2xl border border-brand-blue/30 shadow-[0_0_20px_rgba(0,240,255,0.1)] md:shadow-[0_0_30px_rgba(0,240,255,0.1)] z-30"
            >
              <p className="text-xl md:text-3xl font-bold gradient-text">Top Tier</p>
              <p className="text-[10px] md:text-xs text-gray-400 mt-1 uppercase tracking-wider">Marketing Strategist</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1.7 }}
              className="hidden sm:block absolute -left-4 md:-left-8 lg:-left-12 bottom-16 md:bottom-32 glass-dark p-3 md:p-5 rounded-xl md:rounded-2xl border border-brand-purple/30 shadow-[0_0_20px_rgba(176,38,255,0.1)] md:shadow-[0_0_30px_rgba(176,38,255,0.1)] z-30"
            >
              <p className="text-xl md:text-3xl font-bold text-white">ROI</p>
              <p className="text-[10px] md:text-xs text-brand-purple mt-1 uppercase tracking-wider">Focused Campaigns</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-[10px] text-gray-500 uppercase tracking-[0.3em]">Scroll Explore</span>
        <div className="w-px h-16 bg-white/10 relative overflow-hidden rounded-full">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="w-full h-1/2 bg-gradient-to-b from-transparent via-brand-blue to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
}
