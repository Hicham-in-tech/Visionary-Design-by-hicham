import React, { useState } from 'react';
import { ArrowRight, Menu } from 'lucide-react';

export default function Design5() {
  return (
    <div className="min-h-screen bg-white text-[#111] selection:bg-[#ff2a00] selection:text-white pb-24">
      <nav className="w-full border-b border-[#111] p-6 lg:p-12 flex justify-between items-center">
        <h1 className="text-4xl lg:text-5xl font-black tracking-tighter uppercase">Basel<br/>University</h1>
        <div className="hidden lg:flex gap-16 text-lg font-bold tracking-tight">
          <a href="#" className="hover:text-[#ff2a00]">Programs</a>
          <a href="#" className="hover:text-[#ff2a00]">Research</a>
          <a href="#" className="hover:text-[#ff2a00]">About</a>
        </div>
        <Menu size={40} className="lg:hidden" />
      </nav>

      <main className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#111] border-b border-[#111]">
        <div className="p-6 lg:p-24 space-y-12 flex flex-col justify-center">
          <h2 className="text-7xl lg:text-[10rem] font-black leading-[0.8] tracking-tighter uppercase">
            Pure.<br/><span className="text-[#ff2a00]">Logic.</span>
          </h2>
          <p className="text-2xl font-medium max-w-md leading-snug">
            Embracing function over form. A brutalist, minimalist approach to higher education.
          </p>
          <a href="#" className="inline-flex items-center gap-4 text-3xl font-black tracking-tighter hover:text-[#ff2a00] border-b-4 border-[#111] pb-2 w-max">
            Apply Now <ArrowRight size={32} />
          </a>
        </div>

        <div className="relative aspect-square lg:aspect-auto overflow-hidden bg-[#f4f4f4] flex items-center justify-center">
          {/* Abstract Swiss geometric shape */}
          <div className="absolute w-[150%] h-[50%] bg-[#ff2a00] -rotate-45 mix-blend-multiply opacity-90" />
          <div className="absolute w-[50%] h-[150%] bg-[#111] -rotate-45 mix-blend-multiply opacity-10" />
          <div className="z-10 p-12 text-center text-white mix-blend-difference">
            <h3 className="text-8xl font-black">2026</h3>
          </div>
        </div>
      </main>

      <footer className="p-6 lg:p-12 grid grid-cols-2 lg:grid-cols-4 gap-8 font-bold tracking-tight">
        <div>
          <span className="text-[#ff2a00] mb-4 block">01 / Contact</span>
          info@basel.edu
        </div>
        <div>
          <span className="text-[#ff2a00] mb-4 block">02 / Open Days</span>
          March 24th
        </div>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap');
        body { font-family: 'Inter', sans-serif; }
      `}</style>
    </div>
  );
}