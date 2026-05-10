import React from 'react';
import { ShoppingBag } from 'lucide-react';

interface PlantCardProps {
  title: string;
  price: string;
  image: string;
}

const PlantCard = ({ title, price, image }: PlantCardProps) => {
  return (
    <div className="group relative bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[40px] p-8 transition-all duration-500 hover:bg-white/10 hover:-translate-y-2 overflow-hidden">
      
      {/* Decorative Glow */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-green-500/10 blur-[80px] rounded-full group-hover:bg-green-500/20 transition-all" />

      <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
        {/* Plant Image Container */}
        <div className="w-full md:w-1/2 aspect-square flex items-center justify-center">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-transform duration-700 group-hover:scale-110 group-hover:rotate-3"
          />
        </div>

        {/* Content */}
        <div className="w-full md:w-1/2 space-y-4">
          <h3 className="text-white text-2xl font-bold leading-snug">
            {title}
          </h3>
          <p className="text-zinc-400 text-sm leading-relaxed">
            I recently added a beautiful desk decoration plant to my workspace, and it has made a huge difference!
          </p>
          <div className="text-white text-3xl font-light">
            Rs. {price.replace('$', '')}/-
          </div>
          
          <div className="flex items-center gap-4 pt-2">
            <button className="bg-transparent border border-white/40 hover:border-green-500 hover:text-green-400 text-white px-6 py-2 rounded-xl transition-all font-medium">
              Explore
            </button>
            <button className="w-11 h-11 rounded-xl border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
              <ShoppingBag size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlantCard;