import React from 'react';
import { Leaf, Sun, Wind, Droplets } from 'lucide-react';

export default function Design6() {
  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#2F4F4F]">
      <div className="max-w-7xl mx-auto px-6 pt-8 pb-4 flex justify-between items-center bg-[#FAFAF7] sticky top-0 z-50">
        <div className="flex items-center gap-2 text-[#4A7C59]">
          <Leaf size={28} />
          <span className="text-xl font-bold font-serif tracking-tight">Verdant College</span>
        </div>
        <div className="hidden md:flex gap-8 text-[#6B8E23] font-medium text-sm">
          <a href="#" className="hover:text-[#2F4F4F] transition-colors rounded-full px-4 py-2 hover:bg-[#E8F0E1]">Sustainability</a>
          <a href="#" className="hover:text-[#2F4F4F] transition-colors rounded-full px-4 py-2 hover:bg-[#E8F0E1]">Degrees</a>
          <a href="#" className="hover:text-[#2F4F4F] transition-colors rounded-full px-4 py-2 hover:bg-[#E8F0E1]">Community</a>
        </div>
        <button className="bg-[#4A7C59] text-white px-6 py-2 rounded-full font-medium shadow-sm hover:bg-[#2F4F4F] transition-all hover:shadow-md">
          Visit Us
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-32 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 text-[#6B8E23] bg-[#E8F0E1] px-4 py-1.5 rounded-full text-sm font-semibold">
            <Sun size={16} /> \#1 Green Campus in the Country
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold font-serif leading-[1.1] text-[#2F4F4F]">
            Grow your mind.<br />
            Heal the world.
          </h1>
          <p className="text-lg text-[#556B2F] leading-relaxed max-w-lg">
            We believe in education that respects the earth. Join a community dedicated to sustainable innovation and holistic learning.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <button className="bg-[#4A7C59] text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-[#4A7C59]/30 hover:-translate-y-1 transition-all">
              Start Application
            </button>
            <button className="bg-white text-[#4A7C59] border-2 border-[#E8F0E1] px-8 py-4 rounded-full font-bold hover:border-[#4A7C59] transition-all">
              View Programs
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-[#E8F0E1] rounded-[100px] transform rotate-3 scale-105 z-0" />
          <img 
            src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=1000" 
            alt="Nature" 
            className="relative z-10 rounded-[80px] shadow-2xl w-full h-[600px] object-cover"
          />
          {/* Floating badge */}
          <div className="absolute bottom-10 -left-10 z-20 bg-white p-6 rounded-3xl shadow-xl flex items-center gap-4 hidden md:flex">
            <div className="w-12 h-12 bg-[#E8F0E1] text-[#4A7C59] rounded-full flex items-center justify-center">
              <Sprout />
            </div>
            <div>
              <div className="font-bold text-[#2F4F4F]">Eco-Certified</div>
              <div className="text-sm text-[#6B8E23]">100% Renewable Energy</div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;0,700;1,400&family=Nunito:wght@400;600;700&display=swap');
        body { font-family: 'Nunito', sans-serif; }
        .font-serif { font-family: 'Lora', serif; }
      `}</style>
    </div>
  );
}

function Sprout() {
  return <Wind size={24} />;
}