import { MapPin, Mail, Phone, Linkedin, ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function Hero() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-brown-900 via-brown-800 to-brown-700"
    >
      {/* Decorative grain overlay */}
      <div className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Decorative circles */}
      <div className="absolute top-20 right-16 w-72 h-72 rounded-full bg-brown-500/10 blur-3xl" />
      <div className="absolute bottom-20 left-8 w-56 h-56 rounded-full bg-beige-300/8 blur-2xl" />

      <div className="relative max-w-6xl mx-auto px-6 py-28 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <div
            className={`transition-all duration-1000 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <p className="text-beige-300 text-sm tracking-[0.3em] uppercase mb-4 font-light">
              Portfolio
            </p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-beige-50 leading-tight mb-3">
              Rhessam
            </h1>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-brown-300 leading-tight mb-6 italic">
              Ouidad
            </h1>
            <div className="w-16 h-px bg-brown-300 mb-6" />
            <p className="text-beige-200 text-base md:text-lg leading-relaxed font-light max-w-md mb-8">
              Développeuse Full Stack &amp; Technicienne Spécialisée en Réseaux Informatiques — passionnée par la Data, l'IA et les technologies numériques.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              {[
                { icon: MapPin,  text: 'Kenitra, Maroc' },
                { icon: Phone,   text: '+212 613 07 11 70' },
                { icon: Mail,    text: 'Widadtmsir@gmail.com' },
                { icon: Linkedin,text: 'RHESSAM Ouidad' },
              ].map(({ icon: Icon, text }) => (
                <span
                  key={text}
                  className="flex items-center gap-1.5 text-beige-300 text-xs bg-brown-800/60 border border-brown-600/40 rounded-full px-3 py-1.5"
                >
                  <Icon size={12} className="text-brown-300" />
                  {text}
                </span>
              ))}
            </div>

            <button
              onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 bg-beige-100 text-brown-800 px-6 py-3 rounded-full text-sm font-medium hover:bg-beige-200 transition-all duration-300 hover:shadow-lg hover:shadow-brown-900/30 hover:-translate-y-0.5"
            >
              Découvrir mon profil
              <ChevronDown size={16} />
            </button>
          </div>

          {/* Photo */}
          <div
            className={`flex justify-center md:justify-end transition-all duration-1000 delay-300 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="relative">
              <div className="absolute -inset-3 rounded-2xl bg-gradient-to-br from-brown-400/40 to-brown-600/20 blur-xl" />
              <div className="relative w-64 h-80 md:w-72 md:h-96 rounded-2xl overflow-hidden border-2 border-brown-500/40 shadow-2xl">
                <img
                  src="/image.png"
                  alt="Rhessam Ouidad"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brown-900/30 to-transparent" />
              </div>
              {/* Decorative corner accent */}
              <div className="absolute -bottom-3 -right-3 w-16 h-16 border-b-2 border-r-2 border-brown-400/50 rounded-br-lg" />
              <div className="absolute -top-3 -left-3 w-16 h-16 border-t-2 border-l-2 border-brown-400/50 rounded-tl-lg" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="text-beige-300 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-beige-300 to-transparent animate-pulse" />
      </div>
    </section>
  );
}
