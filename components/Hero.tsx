"use client";
import React from 'react';
import { Play, Star, ChevronRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen w-full flex items-center overflow-hidden">
      
      {/* BACKGROUND GRADIENTS (The Glows) */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-green-900/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-green-500/10 blur-[100px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center pt-24">
        
        {/* LEFT CONTENT */}
        <div className="flex flex-col gap-10">
          <div className="space-y-4">
            <h1 className="text-7xl lg:text-[110px] font-black leading-[0.85] tracking-tighter text-white">
              Earth's <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600">
                Exhale.
              </span>
            </h1>
            <p className="text-zinc-400 text-lg max-w-md font-medium leading-relaxed">
              "Earth Exhale" symbolizes the purity and vitality of the natural environment and its role in sustaining life.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <button className="bg-green-500 hover:bg-green-400 text-black px-10 py-4 rounded-full font-bold uppercase tracking-widest text-xs transition-all shadow-[0_0_20px_rgba(34,197,94,0.4)]">
              Buy Now
            </button>
            <button className="flex items-center gap-4 text-white font-bold uppercase tracking-widest text-xs group">
              <span className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center bg-white/5 backdrop-blur-md group-hover:bg-green-500 transition-all">
                <Play size={18} fill="currentColor" className="ml-1" />
              </span>
              Live Demo
            </button>
          </div>

          {/* Testimonial Bubble */}
          <div className="figma-glass p-6 rounded-[35px] max-w-xs mt-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-zinc-800 border border-green-500/30" />
              <div>
                <p className="text-white font-bold text-[13px]">Ronnie Hamill</p>
                <div className="flex gap-0.5 text-green-400">
                   {[...Array(5)].map((_, i) => <Star key={i} size={10} fill="currentColor" />)}
                </div>
              </div>
            </div>
            <p className="text-zinc-300 text-[11px] italic leading-snug">
              "I recently added a beautiful decoration plant to my workspace, and it has made a huge difference!"
            </p>
          </div>
        </div>

        {/* RIGHT CONTENT - Floating Product Card */}
        <div className="relative flex justify-end">
          <div className="figma-glass p-7 rounded-[60px] w-full max-w-[440px] shadow-2xl relative z-10">
            {/* The Plant Image Container */}
            <div className="rounded-[45px] overflow-hidden aspect-[4/5] bg-[#0c0c0c] mb-8 group">
              <img 
                src="/images/plant.png" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                alt="Aglaonema" 
              />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-green-500 text-[10px] font-black uppercase tracking-[0.3em] mb-1 block">Indoor Plant</span>
                  <h2 className="text-white text-4xl font-bold leading-tight">Aglaonema <br /> plant</h2>
                </div>
                <button className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-green-500 transition-colors">
                  <ChevronRight size={24} />
                </button>
              </div>

              <div className="flex justify-between items-center pt-4">
                <button className="px-8 py-3 border border-white/30 rounded-2xl text-white font-bold hover:bg-white hover:text-black transition-all">
                  Buy Now
                </button>
                <div className="flex gap-1.5">
                  <div className="w-8 h-1 bg-white rounded-full" />
                  <div className="w-1.5 h-1 bg-white/30 rounded-full" />
                  <div className="w-1.5 h-1 bg-white/30 rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;