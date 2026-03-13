import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const links = [
    { name: 'Home', path: '/' },
    { name: 'Faculties', path: '/faculties' },
    { name: 'Programs', path: '/programs' },
    { name: 'Admissions', path: '/admissions' },
    { name: 'News & Events', path: '/news' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="bg-blue-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="text-2xl font-bold tracking-tight">University<span className="text-blue-300">Hub</span></Link>
          <div className="hidden md:flex space-x-8">
            {links.map((link) => (
              <Link key={link.name} to={link.path} className="hover:text-blue-300 transition-colors font-medium">
                {link.name}
              </Link>
            ))}
            <Link to="/portal" className="bg-white text-blue-900 px-5 py-2 rounded-md font-semibold hover:bg-blue-100 transition-colors">
              Student Portal
            </Link>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-blue-800 px-4 pt-2 pb-4 space-y-2">
          {links.map((link) => (
            <Link key={link.name} to={link.path} className="block py-2 hover:text-blue-300 transition-colors font-medium" onClick={() => setIsOpen(false)}>
              {link.name}
            </Link>
          ))}
          <Link to="/portal" className="block mt-4 bg-white text-blue-900 px-4 py-2 text-center rounded-md font-semibold" onClick={() => setIsOpen(false)}>
            Student Portal
          </Link>
        </div>
      )}
    </nav>
  );
}