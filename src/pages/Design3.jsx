import React, { useState, useEffect } from 'react';
import { BookOpen, GraduationCap, Library, Search, ChevronRight } from 'lucide-react';

export default function Design3() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#Fdfbf7] text-[#2c2825] font-serif selection:bg-[#8B2635] selection:text-white">
      <nav className={`fixed w-full z-50 transition-all duration-300 border-b-2 border-[#2c2825] ${scrolled ? 'bg-[#Fdfbf7] py-4' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <BookOpen size={32} className="text-[#8B2635]" />
            <h1 className="text-3xl font-bold tracking-tight uppercase">Saint<span className="italic font-light lowercase px-1">et</span>Scholars</h1>
          </div>
          <div className="hidden md:flex gap-8 font-sans text-sm tracking-widest font-semibold uppercase">
            <a href="#" className="hover:text-[#8B2635] border-b border-transparent hover:border-[#8B2635] pb-1">Academics</a>
            <a href="#" className="hover:text-[#8B2635] border-b border-transparent hover:border-[#8B2635] pb-1">Admissions</a>
            <a href="#" className="hover:text-[#8B2635] border-b border-transparent hover:border-[#8B2635] pb-1">Campus</a>
          </div>
          <button className="border-2 border-[#2c2825] p-2 hover:bg-[#8B2635] hover:text-white hover:border-[#8B2635] transition-all">
            <Search size={20} />
          </button>
        </div>
      </nav>

      <header className="pt-40 pb-20 px-6 border-b-4 border-double border-[#2c2825]">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <p className="font-sans text-sm font-bold tracking-[0.3em] text-[#8B2635] uppercase">Established 1894</p>
          <h2 className="text-6xl md:text-8xl font-black leading-none">
            Knowledge <br/><span className="italic font-light text-[#8B2635]">for the</span> Ages.
          </h2>
          <p className="text-xl md:text-2xl max-w-2xl mx-auto text-[#5a534e]">
            A tradition of academic rigor, fostering the brilliant minds of tomorrow through classical inquiry.
          </p>
          <div className="flex justify-center gap-4 pt-8">
            <button className="bg-[#2c2825] text-[#Fdfbf7] px-8 py-4 font-sans font-bold tracking-widest text-sm uppercase hover:bg-[#8B2635] transition-colors">
              Begin Journey
            </button>
            <button className="border-2 border-[#2c2825] px-8 py-4 font-sans font-bold tracking-widest text-sm uppercase hover:bg-[#2c2825] hover:text-[#Fdfbf7] transition-colors">
              Explore
            </button>
          </div>
        </div>
      </header>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: GraduationCap, title: "Undergraduate", desc: "Rigorous liberal arts curriculum designed for profound thinking." },
            { icon: Library, title: "Research Library", desc: "Access to millions of ancient texts, manuscripts, and modern journals." },
            { icon: BookOpen, title: "Graduate Studies", desc: "Advanced degrees taught by world-renowned faculty and researchers." }
          ].map((item, i) => (
            <div key={i} className="text-center group cursor-pointer">
              <div className="mx-auto w-20 h-20 border-2 border-[#2c2825] flex items-center justify-center rounded-full mb-6 group-hover:bg-[#8B2635] group-hover:text-[#Fdfbf7] group-hover:border-[#8B2635] transition-all">
                <item.icon size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
              <p className="text-[#5a534e] mb-6">{item.desc}</p>
              <div className="font-sans text-xs font-bold tracking-widest uppercase text-[#8B2635] flex items-center justify-center gap-2">
                Learn More <ChevronRight size={14} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-[#2c2825] text-[#Fdfbf7] py-12 text-center border-t-8 border-[#8B2635]">
        <h2 className="text-4xl font-bold mb-6">Saint & Scholars</h2>
        <p className="font-sans text-sm tracking-widest opacity-50">© 2026. ALL RIGHTS RESERVED.</p>
      </footer>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=Karla:wght@400;700&display=swap');
        body { font-family: 'Playfair Display', serif; }
        .font-sans { font-family: 'Karla', sans-serif; }
      `}</style>
    </div>
  );
}