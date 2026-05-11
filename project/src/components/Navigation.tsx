import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { href: '#about',      label: 'Profil' },
  { href: '#skills',     label: 'Compétences' },
  { href: '#experience', label: 'Expériences' },
  { href: '#education',  label: 'Formation' },
  { href: '#contact',    label: 'Contact' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { threshold: 0.4 }
    );
    links.forEach(l => {
      const el = document.querySelector(l.href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-beige-50/95 backdrop-blur-md shadow-sm border-b border-brown-100/60'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-serif text-lg tracking-widest text-brown-800 hover:text-brown-600 transition-colors uppercase"
        >
          R. Ouidad
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <button
              key={l.href}
              onClick={() => scrollTo(l.href)}
              className={`text-sm tracking-wide transition-colors relative pb-0.5 group ${
                active === l.href.slice(1)
                  ? 'text-brown-700 font-medium'
                  : 'text-brown-500 hover:text-brown-800'
              }`}
            >
              {l.label}
              <span
                className={`absolute bottom-0 left-0 h-px bg-brown-500 transition-all duration-300 ${
                  active === l.href.slice(1) ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </button>
          ))}
        </nav>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-brown-700 hover:text-brown-900 transition-colors"
          onClick={() => setOpen(o => !o)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        } bg-beige-50 border-b border-brown-100`}
      >
        <nav className="flex flex-col px-6 pb-4 gap-1">
          {links.map(l => (
            <button
              key={l.href}
              onClick={() => scrollTo(l.href)}
              className="text-left py-2.5 text-sm text-brown-700 border-b border-beige-200 last:border-0 hover:text-brown-900 transition-colors"
            >
              {l.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
