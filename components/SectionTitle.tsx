import React from 'react';

const SectionTitle = ({ title }: { title: string }) => {
  return (
    <div className="flex justify-center mb-16">
      <div className="relative inline-block px-8 py-3 border border-green-500/30 rounded-2xl bg-white/5 backdrop-blur-sm">
        <h2 className="text-white text-2xl md:text-4xl font-bold tracking-tight text-center">
          {title}
        </h2>
        {/* Subtle decorative corners */}
        <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-green-500 rounded-tl-lg" />
        <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-green-500 rounded-br-lg" />
      </div>
    </div>
  );
};

export default SectionTitle;