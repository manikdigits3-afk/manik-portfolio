"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Camera, Heart, MessageCircle } from "lucide-react";

export default function InstagramFeed() {
  const posts = [1, 2, 3, 4, 5];

  return (
    <section className="py-20 md:py-32 bg-[#0a0a0a] border-y border-white/5 relative overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[300px] md:w-[400px] h-[300px] md:h-[400px] bg-gradient-to-tr from-brand-blue/10 to-brand-purple/10 rounded-full blur-[80px] md:blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-10 md:mb-16 gap-6 text-center md:text-left">
          <div>
            <h2 className="text-xs md:text-sm text-brand-purple uppercase tracking-widest font-bold mb-3 md:mb-4">Stay Updated</h2>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold">
              Follow On <span className="gradient-text">Instagram</span>
            </h3>
          </div>
          <a href="#" className="flex items-center gap-2 px-5 md:px-6 py-2.5 md:py-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm md:text-base font-medium hover:scale-105 transition-transform">
            <Camera className="w-4 h-4 md:w-5 md:h-5" />
            @manikandan_digital
          </a>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-8 snap-x scrollbar-hide">
          {posts.map((post, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="min-w-[280px] md:min-w-[320px] aspect-[4/5] relative rounded-3xl overflow-hidden group snap-center flex-shrink-0 cursor-pointer"
            >
              <Image 
                src="/insta.png" 
                alt="Instagram Post" 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6">
                <div className="flex items-center gap-2 text-white font-bold">
                  <Heart className="fill-white" size={24} />
                  <span>1.2k</span>
                </div>
                <div className="flex items-center gap-2 text-white font-bold">
                  <MessageCircle className="fill-white" size={24} />
                  <span>84</span>
                </div>
              </div>

              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center">
                <Camera size={16} className="text-white" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
