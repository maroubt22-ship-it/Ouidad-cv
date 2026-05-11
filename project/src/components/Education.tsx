import { useInView } from '../hooks/useInView';
import { GraduationCap } from 'lucide-react';

const education = [
  {
    degree: 'Diplôme de Technicien Spécialisé en Réseau Informatique',
    school: 'I.S.T.A SIDI KACEM',
    period: '2012 — 2014',
    highlight: true,
  },
  {
    degree: 'Diplôme de Technicien en Maintenance et Support Informatique et Réseaux',
    school: 'I.S.T.A SIDI SLIMANE',
    period: '2010 — 2012',
    highlight: false,
  },
  {
    degree: '2ème Année Baccalauréat — Option Sciences Physiques',
    school: 'Lycée Zineb Nafzaouia',
    period: '2009 — 2010',
    highlight: false,
  },
];

export default function Education() {
  const { ref, inView } = useInView();

  return (
    <section id="education" ref={ref} className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div
          className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-px bg-brown-400" />
            <p className="text-brown-500 text-sm tracking-[0.25em] uppercase font-light">Diplômes</p>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-brown-900 mb-12">Formation</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {education.map((edu, i) => (
            <EducationCard key={edu.degree} edu={edu} index={i} />
          ))}
        </div>

        {/* Decorative quote */}
        <div
          className={`mt-16 transition-all duration-700 delay-400 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="relative p-8 md:p-12 bg-brown-900 rounded-2xl overflow-hidden text-center">
            <div className="absolute top-4 left-6 text-7xl text-brown-700 font-serif leading-none select-none">"</div>
            <p className="relative font-serif text-xl md:text-2xl text-beige-100 italic leading-relaxed max-w-2xl mx-auto">
              L'apprentissage est un voyage continu — chaque compétence acquise est une porte ouverte vers de nouvelles opportunités.
            </p>
            <div className="absolute bottom-4 right-6 text-7xl text-brown-700 font-serif leading-none select-none rotate-180">"</div>
            <div className="mt-6 w-12 h-px bg-brown-500 mx-auto" />
            <p className="mt-3 text-sm text-brown-400 tracking-widest uppercase">Rhessam Ouidad</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function EducationCard({
  edu,
  index,
}: {
  edu: (typeof education)[number];
  index: number;
}) {
  const { ref, inView } = useInView();

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`group transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <div
        className={`h-full p-7 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
          edu.highlight
            ? 'bg-brown-800 border-brown-600 hover:shadow-brown-900/40'
            : 'bg-beige-50 border-beige-200 hover:border-brown-200 hover:shadow-beige-300/50'
        }`}
      >
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${
            edu.highlight ? 'bg-brown-600' : 'bg-brown-100 group-hover:bg-brown-500 transition-colors duration-300'
          }`}
        >
          <GraduationCap
            size={20}
            className={edu.highlight ? 'text-beige-100' : 'text-brown-600 group-hover:text-white transition-colors duration-300'}
          />
        </div>

        <p
          className={`text-xs mb-3 tracking-widest uppercase font-light ${
            edu.highlight ? 'text-brown-400' : 'text-brown-400'
          }`}
        >
          {edu.period}
        </p>

        <h3
          className={`font-semibold text-sm leading-snug mb-3 ${
            edu.highlight ? 'text-beige-100' : 'text-brown-900'
          }`}
        >
          {edu.degree}
        </h3>

        <div className={`w-8 h-px mb-3 ${edu.highlight ? 'bg-brown-500' : 'bg-brown-200'}`} />

        <p
          className={`text-xs font-light tracking-wide ${
            edu.highlight ? 'text-brown-300' : 'text-brown-500'
          }`}
        >
          {edu.school}
        </p>
      </div>
    </div>
  );
}
