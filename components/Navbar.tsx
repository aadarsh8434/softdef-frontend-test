"use client";
import React from 'react';
import Image from 'next/image';
import { Search, ShoppingCart, Menu } from 'lucide-react';

const Navbar = () => {
  return (
    // Height 100px-110px rakhi hai Figma ke hisab se
    <header className="absolute top-0 left-0 w-full z-[100] h-[110px] flex items-center bg-transparent">
      <div className="max-w-[1440px] mx-auto w-full px-10 lg:px-20 flex items-center justify-between">
        
        {/* LEFT: Logo area */}
        <div className="flex items-center gap-4 cursor-pointer">
          <div className="relative w-12 h-12 flex items-center justify-center bg-white/5 backdrop-blur-3xl rounded-[18px] border border-white/10 shadow-2xl">
            <Image 
              src="/images/logo.png" 
              alt="Logo" 
              width={24} 
              height={24}
              className="object-contain"
            />
          </div>
          <span className="text-white text-2xl font-bold tracking-tighter italic">
            FloraVision<span className="text-green-500">.</span>
          </span>
        </div>

        {/* CENTER: Navigation (The most important part for the look) */}
        <nav className="hidden md:flex items-center gap-16">
          <a href="#" className="relative text-white text-[12px] font-black uppercase tracking-[0.3em]">
            Home
            {/* Active Indicator Line below Home */}
            <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-green-500 rounded-full"></span>
          </a>
          <a href="#" className="text-white/40 hover:text-white text-[12px] font-black uppercase tracking-[0.3em] transition-all duration-300">
            Plants Type
          </a>
          <a href="#" className="text-white/40 hover:text-white text-[12px] font-black uppercase tracking-[0.3em] transition-all duration-300">
            More
          </a>
          <a href="#" className="text-white/40 hover:text-white text-[12px] font-black uppercase tracking-[0.3em] transition-all duration-300">
            Contact
          </a>
        </nav>

        {/* RIGHT: Icons */}
        <div className="flex items-center gap-8 text-white">
          <button className="hover:text-green-500 transition-colors">
            <Search size={22} strokeWidth={2.5} />
          </button>
          
          <div className="relative cursor-pointer hover:text-green-500 transition-colors">
            <ShoppingCart size={22} strokeWidth={2.5} />
            <span className="absolute -top-2 -right-2 bg-green-500 text-black text-[10px] font-black w-4 h-4 flex items-center justify-center rounded-full">
              2
            </span>
          </div>

          {/* Mobile Menu Icon */}
          <button className="md:hidden">
            <Menu size={26} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;