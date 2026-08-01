import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Dumbbell } from 'lucide-react';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Plans', href: '#plans' },
    { label: 'Trainers', href: '#trainers' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-bg/70 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-white font-bold text-xl">
          <Dumbbell className="text-primary" size={24} />
          FitCoach
        </div>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a key={link.label} href={link.href} className="text-text-muted hover:text-white transition-colors">
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Link to="/login" className="text-white hover:text-primary transition-colors">Login</Link>
          <Link
            to="/register"
            className="px-5 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-medium"
          >
            Get Started
          </Link>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-bg/95 px-6 py-4 flex flex-col gap-4">
          {links.map((link) => (
            <a key={link.label} href={link.href} className="text-text-muted" onClick={() => setIsOpen(false)}>
              {link.label}
            </a>
          ))}
          <Link to="/login" className="text-white">Login</Link>
          <Link to="/register" className="text-primary font-medium">Get Started</Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;