import React, { useState, useEffect } from 'react';
import { 
  Leaf, Sun, Wind, Droplets,
  ArrowRight, 
  Search, 
  Menu, 
  X, 
  ChevronDown, 
  MapPin, 
  Phone,
  Globe,
  BookOpen,
  Users,
  Award,
  Mail,
  GraduationCap,
  Calendar,
  FileText,
  Building2,
  Lock,
  MessageSquare,
  Facebook,
  Twitter,
  Linkedin,
  Clock
} from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed w-full z-[100] transition-all duration-300">
      {/* Top Bar - Professional Utility */}
      <div className={`bg-[#0a1a35] text-white/70 py-2 border-b border-white/10 transition-all ${isScrolled ? 'h-0 py-0 overflow-hidden' : 'block'}`}>
        <div className="max-w-[1600px] mx-auto px-10 flex justify-between items-center text-[11px] font-semibold tracking-wider">
          <div className="flex gap-8">
            <span className="flex items-center gap-2"><MapPin size={12} className="text-[#c5a059]" /> Taroudant, Maroc</span>
            <span className="flex items-center gap-2"><Phone size={12} className="text-[#c5a059]" /> +212 5 28 55 10 10</span>
          </div>
          <div className="flex gap-6 items-center">
            <a href="#" className="hover:text-white">Portail UIZ</a>
            <a href="#" className="hover:text-white">Webmail</a>
            <div className="flex gap-3 ml-4 border-l border-white/20 pl-6">
              <button className="text-white">FR</button>
              <button className="hover:text-white">AR</button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className={`transition-all duration-300 ${isScrolled ? 'bg-white shadow-xl py-3' : 'bg-white py-6'}`}>
        <div className="max-w-[1600px] mx-auto px-10 flex justify-between items-center">
          {/* Institutional Brand */}
          <div className="flex items-center gap-6">
            <div className="w-14 h-14 border-2 border-[#1e4da1] p-1 flex items-center justify-center shrink-0">
               <div className="w-full h-full bg-[#1e4da1] flex items-center justify-center text-white font-serif text-2xl font-black italic">FP</div>
            </div>
            <div className="flex flex-col border-l border-gray-200 pl-6">
              <h1 className="text-[#1e4da1] font-serif text-2xl font-black leading-tight tracking-tight uppercase">
                Faculté Polydisciplinaire
              </h1>
              <p className="text-[#228b22] font-bold text-[11px] uppercase tracking-[0.4em]">
                Taroudant • Université Ibn Zohr
              </p>
            </div>
          </div>

          {/* Structured Menu */}
          <div className="hidden lg:flex items-center gap-2">
            {['L\'Institution', 'Formations', 'Recherche', 'Vie Étudiante', 'E-Services'].map((item) => (
              <button key={item} className="px-5 py-2 text-[#0a1a35] font-bold text-[13px] uppercase tracking-wider hover:text-[#1e4da1] transition-colors flex items-center gap-1 group">
                {item} <ChevronDown size={14} className="text-gray-300 group-hover:rotate-180 transition-transform" />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <Search size={20} className="text-gray-400 cursor-pointer hover:text-[#1e4da1]" />
            <button className="bg-[#1e4da1] text-white px-8 py-3.5 text-[12px] font-black uppercase tracking-[0.2em] hover:bg-[#0a1a35] transition-all shadow-md active:scale-95">
              Accès E.N.T
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

const Hero = () => (
  <section className="relative min-h-[90vh] pt-40 flex items-center bg-[#fdfdfd] overflow-hidden">
    {/* Architectural Backdrop */}
    <div className="absolute top-0 right-0 w-1/2 h-full bg-gray-50 pointer-events-none overflow-hidden">
       <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
       <img 
         src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=1400" 
         className="w-full h-full object-cover grayscale opacity-40" 
         alt="" 
       />
    </div>

    <div className="max-w-[1600px] mx-auto px-10 grid grid-cols-1 lg:grid-cols-12 gap-20 relative z-10">
      <div className="lg:col-span-7 space-y-12">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
             <span className="w-12 h-1 bg-[#c5a059]" />
             <span className="text-[12px] font-black text-[#c5a059] uppercase tracking-[0.5em]">Établissement d'Excellence</span>
          </div>
          <h2 className="text-6xl md:text-8xl font-serif text-[#0a1a35] font-black leading-[0.9] tracking-tighter">
            Forger les <span className="italic text-[#1e4da1]">Compétences</span> <br />de demain.
          </h2>
          <p className="text-xl text-gray-500 font-light leading-relaxed max-w-2xl border-l-4 border-[#1e4da1] pl-8">
            Une institution académique majeure du Sud du Maroc, dédiée à l'innovation scientifique et au développement intellectuel au sein de l'Université Ibn Zohr.
          </p>
        </div>

        <div className="flex flex-wrap gap-6 pt-4">
          <button className="bg-[#1e4da1] text-white px-12 py-5 text-[12px] font-black uppercase tracking-[0.2em] flex items-center gap-4 hover:bg-[#0a1a35] transition-all group">
            Catalogue des Formations <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
          </button>
          <button className="border-2 border-gray-200 text-[#0a1a35] px-12 py-5 text-[12px] font-black uppercase tracking-[0.2em] hover:bg-gray-50 transition-all">
            Nous Contacter
          </button>
        </div>

        <div className="grid grid-cols-3 gap-12 pt-16 border-t border-gray-100">
          {[
            { label: 'Étudiants Inscrits', val: '6,500' },
            { label: 'Enseignants-Chercheurs', val: '120' },
            { label: 'Filières Accréditées', val: '24' }
          ].map(stat => (
            <div key={stat.label}>
              <div className="text-4xl font-serif font-black text-[#0a1a35] mb-1">{stat.val}</div>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const SectionHeading = ({ subtitle, title, centered = false }) => (
  <div className={`mb-20 space-y-4 ${centered ? 'text-center' : ''}`}>
    <div className={`flex items-center gap-4 ${centered ? 'justify-center' : ''}`}>
      <span className="w-8 h-[2px] bg-[#228b22]" />
      <span className="text-[11px] font-black text-[#228b22] uppercase tracking-[0.4em]">{subtitle}</span>
    </div>
    <h2 className="text-4xl md:text-5xl font-serif text-[#0a1a35] font-black tracking-tight">{title}</h2>
  </div>
);

const FeatureGrid = () => (
  <section className="py-32 px-10 bg-white">
    <div className="max-w-[1600px] mx-auto">
      <SectionHeading subtitle="Expertise" title="L'Enseignement Supérieur Redéfini" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1px bg-gray-200 border border-gray-200">
        {[
          { icon: <BookOpen />, title: "Bibliothèque Centrale", desc: "Accès à plus de 50,000 ouvrages et ressources numériques internationales." },
          { icon: <Building2 />, title: "Pôles de Recherche", desc: "Laboratoires de pointe en biotechnologie, énergies et sciences sociales." },
          { icon: <Globe />, title: "Rayonnement", desc: "Coopération internationale avec des universités européennes et africaines." },
          { icon: <Award />, title: "Excellence", desc: "Des programmes certifiés répondant aux standards de qualité nationaux." },
          { icon: <Users />, title: "Vie Étudiante", desc: "Un campus dynamique favorisant l'initiative et le leadership étudiant." },
          { icon: <Lock />, title: "Portail ENT", desc: "Services numériques sécurisés pour la gestion du parcours académique." }
        ].map((f, i) => (
          <div key={i} className="bg-white p-12 hover:bg-gray-50 transition-colors group">
            <div className="w-12 h-12 text-[#1e4da1] mb-8 group-hover:scale-110 transition-transform">
              {React.cloneElement(f.icon, { size: 32, strokeWidth: 1.5 })}
            </div>
            <h4 className="text-xl font-bold text-[#0a1a35] mb-4">{f.title}</h4>
            <p className="text-gray-500 text-sm leading-relaxed font-light">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const DepartmentSection = () => (
  <section className="py-32 bg-[#0a1a35] px-10 relative overflow-hidden text-white">
    <div className="max-w-[1600px] mx-auto relative z-10">
      <div className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-8">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
             <span className="w-12 h-1 bg-[#c5a059]" />
             <span className="text-[11px] font-black text-[#c5a059] uppercase tracking-[0.4em]">Départements</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-serif font-black italic">Nos Domaines de Compétence.</h2>
        </div>
        <button className="border border-white/20 px-10 py-4 text-[11px] font-black uppercase tracking-widest hover:bg-white hover:text-[#0a1a35] transition-all">
          Voir l'Offre de Formation
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { name: "Sciences Exactes", icon: "SE", desc: "Mathématiques, Physique & Informatique appliquée." },
          { name: "Sciences de la Vie", icon: "SV", desc: "Biologie, Environnement & Agro-technologies." },
          { name: "Gestion & Économie", icon: "GE", desc: "Management, Finance & Économie Sociale." },
          { name: "Langues & Lettres", icon: "LL", desc: "Communication, Langues & Sciences Humaines." }
        ].map((dept, i) => (
          <div key={i} className="border border-white/10 p-10 hover:border-[#c5a059] transition-all group cursor-pointer relative">
            <div className="text-5xl font-serif font-black opacity-10 absolute top-6 right-6 group-hover:opacity-100 transition-opacity text-[#c5a059]">
              {dept.icon}
            </div>
            <h4 className="text-2xl font-bold mb-6 pt-10">{dept.name}</h4>
            <p className="text-white/50 text-sm leading-relaxed mb-8">{dept.desc}</p>
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#c5a059]">
              Découvrir <ArrowRight size={14} />
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-white pt-32 pb-12 px-10 border-t border-gray-100">
    <div className="max-w-[1600px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 mb-32">
        <div className="lg:col-span-4 space-y-10">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-[#0a1a35] flex items-center justify-center p-2">
               <div className="w-full h-full border border-white/20 flex items-center justify-center text-white font-serif font-black text-2xl italic">FP</div>
            </div>
            <div>
              <span className="text-2xl font-serif font-black block leading-none text-[#0a1a35]">FPT Taroudant</span>
              <span className="text-[10px] font-bold text-[#228b22] tracking-[0.3em] uppercase mt-1 block">Université Ibn Zohr</span>
            </div>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
            Un pôle d'excellence dédié à la formation supérieure et à la recherche scientifique au service du développement régional et national.
          </p>
          <div className="flex gap-4">
            <div className="w-10 h-10 border border-gray-200 flex items-center justify-center text-gray-400 hover:text-[#1e4da1] cursor-pointer"><Facebook size={18}/></div>
            <div className="w-10 h-10 border border-gray-200 flex items-center justify-center text-gray-400 hover:text-[#1e4da1] cursor-pointer"><Twitter size={18}/></div>
            <div className="w-10 h-10 border border-gray-200 flex items-center justify-center text-gray-400 hover:text-[#1e4da1] cursor-pointer"><Linkedin size={18}/></div>
          </div>
        </div>

        <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-12">
          {[
            { title: "Scolarité", items: ["Calendrier Universitaire", "Modalités d'Inscription", "Examens & Notes", "Bourses d'Études"] },
            { title: "Départements", items: ["Maths-Info", "Biologie", "Gestion-Éco", "Communication"] },
            { title: "Contact", items: ["Avenue de la Faculté, Taroudant", "+212 5 28 55 10 10", "contact.fpt@uiz.ac.ma", "Assistance Technique"] }
          ].map(col => (
            <div key={col.title}>
              <h5 className="text-[11px] font-black uppercase tracking-[0.3em] text-[#0a1a35] mb-10">{col.title}</h5>
              <ul className="space-y-4">
                {col.items.map(item => (
                  <li key={item}><a href="#" className="text-[13px] text-gray-500 hover:text-[#1e4da1] transition-all">{item}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400">
        <p>© 2026 Faculté Polydisciplinaire de Taroudant. Tous droits réservés.</p>
        <div className="flex gap-12">
          <a href="#" className="hover:text-[#0a1a35]">Mentions Légales</a>
          <a href="#" className="hover:text-[#0a1a35]">Plan du Site</a>
          <a href="#" className="hover:text-[#0a1a35]">Accessibilité</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function Design7() {
  return (
    <div className="min-h-screen bg-white text-[#0a1a35] font-sans antialiased selection:bg-[#c5a059] selection:text-white">
      <Navbar />
      <Hero />
      <FeatureGrid />
      <DepartmentSection />

      {/* Strategic Vision Section */}
      <section className="py-40 px-10">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
          <div className="space-y-12">
            <SectionHeading subtitle="Engagement" title="Un Rayonnement Scientifique National." />
            <p className="text-xl text-gray-500 font-light leading-relaxed">
              La FPT s'engage dans une démarche de qualité continue, favorisant l'insertion professionnelle de ses lauréats et l'excellence de ses productions scientifiques.
            </p>
            <div className="space-y-6">
               {[
                 "Développement de filières professionnalisantes.",
                 "Soutien à l'entrepreneuriat étudiant.",
                 "Innovation au service de l'agriculture régionale.",
                 "Digitalisation intégrale des services administratifs."
               ].map((text, i) => (
                 <div key={i} className="flex items-start gap-4 group">
                    <div className="mt-1 w-5 h-5 rounded-full bg-[#228b22]/10 flex items-center justify-center text-[#228b22] group-hover:bg-[#228b22] group-hover:text-white transition-all">
                       <CheckCircle size={12} />
                    </div>
                    <span className="text-gray-700 font-bold">{text}</span>
                 </div>
               ))}
            </div>
            <button className="text-[#1e4da1] font-black text-[12px] uppercase tracking-[0.3em] border-b-2 border-[#1e4da1] pb-2 hover:text-[#0a1a35] hover:border-[#0a1a35] transition-all">
               Consulter notre vision stratégique
            </button>
          </div>
          <div className="relative">
             <div className="aspect-square bg-gray-100 overflow-hidden shadow-2xl">
               <img src="https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover grayscale" alt="" />
             </div>
             {/* Architectural Overlays */}
             <div className="absolute -bottom-10 -left-10 bg-[#c5a059] p-12 text-white max-w-xs shadow-2xl">
                <p className="font-serif italic text-2xl leading-tight">"L'innovation est l'ADN de notre faculté."</p>
                <div className="mt-6 text-[10px] font-black uppercase tracking-widest text-white/60">Équipe Décanale</div>
             </div>
          </div>
        </div>
      </section>

      {/* Professional Call to Action */}
      <section className="py-24 bg-gray-50 px-10">
        <div className="max-w-[1600px] mx-auto bg-white border border-gray-200 p-20 flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left">
           <div className="space-y-4">
              <h3 className="text-3xl font-serif font-black text-[#0a1a35]">Rejoignez la FPT à la rentrée 2026.</h3>
              <p className="text-gray-500 font-light">Le guide complet des procédures d'inscription est désormais disponible.</p>
           </div>
           <div className="flex gap-4">
              <button className="bg-[#0a1a35] text-white px-10 py-4 text-[11px] font-black uppercase tracking-widest hover:bg-[#1e4da1] transition-all shadow-xl">
                 Espace Inscription
              </button>
              <button className="border border-gray-200 px-10 py-4 text-[11px] font-black uppercase tracking-widest hover:bg-gray-50 transition-all">
                 Télécharger le PDF
              </button>
           </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,900;1,900&family=Plus+Jakarta+Sans:wght@200;300;400;500;600;700;800&display=swap');
        
        body {
          font-family: 'Plus Jakarta Sans', sans-serif;
          letter-spacing: -0.01em;
        }

        h1, h2, h3, h4, .font-serif {
          font-family: 'Playfair Display', serif;
        }

        .bg-1px {
          gap: 1px;
        }

        /* Subtle scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #f9fafb;
        }
        ::-webkit-scrollbar-thumb {
          background: #0a1a35;
        }
      `}</style>
    </div>
  );
}

// Simple internal component to avoid missing import
const CheckCircle = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6L9 17l-5-5" />
  </svg>
);