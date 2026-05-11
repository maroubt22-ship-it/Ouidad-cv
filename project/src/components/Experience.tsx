import { useInView } from '../hooks/useInView';
import { Briefcase, Calendar } from 'lucide-react';

const experiences = [
  {
    company: 'Incubateur Digital Solidaire de Salé',
    subtitle: 'Fondation Mohamed V de Solidarité',
    role: 'Formation Qualifiante en Intelligence Artificielle',
    period: '2025 — Présent',
    duration: 'En cours',
    tasks: [
      'Formation IA en mode dual (théorie + pratique).',
      'Développement de projets IA en conditions réelles.',
    ],
    current: true,
  },
  {
    company: 'World Wide Progress',
    role: 'Stagiaire Python & Analyse de données / IA',
    period: '2025',
    duration: '2 mois',
    tasks: [
      'Manipulation et analyse des données avec Python.',
      'Réalisation de projets en intelligence artificielle.',
      'Analyse et visualisation des données.',
      'Création de tableaux de bord interactifs.',
    ],
  },
  {
    company: 'Orientation Carrefour',
    role: 'Responsable clientèle',
    period: '2023',
    duration: '7 mois',
    tasks: [
      'Création des bases de données des forums.',
      'Relance téléphonique et suivi des candidats.',
      'Gestion des inscriptions aux études post-Bac.',
    ],
  },
  {
    company: 'Webhelp',
    role: 'Stagiaire service technique',
    period: '2022',
    duration: '4 mois',
    tasks: [
      'Installation et configuration des systèmes informatiques.',
      'Maintenance du matériel et des logiciels.',
      'Support technique interne et à distance.',
      'Gestion des incidents via système de tickets.',
      'Suivi des projets techniques.',
    ],
  },
  {
    company: 'Direction Provinciale — Ministère de l\'Éducation nationale',
    role: 'Stagiaire',
    period: '2019',
    duration: '2 mois',
    tasks: [
      'Installation du réseau informatique et téléphonique.',
      'Stage en service des examens.',
    ],
  },
  {
    company: 'Société INTEGRANET SARL',
    role: 'Stagiaire',
    period: '2018',
    duration: '2 mois',
    tasks: [
      'Modifications du réseau informatique à la DGSN.',
      'Vérification du réseau installé à l\'Université MED V.',
    ],
  },
  {
    company: 'Municipalité SIDI SLIMANE',
    role: 'Stagiaire administratif',
    period: '2018',
    duration: '6 mois',
    tasks: [
      'Accueil du public.',
      'Rédaction et délivrance des documents administratifs.',
    ],
  },
];

export default function Experience() {
  const { ref, inView } = useInView();

  return (
    <section id="experience" ref={ref} className="py-24 bg-beige-50">
      <div className="max-w-6xl mx-auto px-6">
        <div
          className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-px bg-brown-400" />
            <p className="text-brown-500 text-sm tracking-[0.25em] uppercase font-light">Parcours</p>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-brown-900 mb-12">Expériences Professionnelles</h2>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-5 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-brown-300 via-brown-200 to-transparent" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <ExperienceCard key={exp.company + exp.period} exp={exp} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({
  exp,
  index,
}: {
  exp: (typeof experiences)[number];
  index: number;
}) {
  const { ref, inView } = useInView();

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`relative pl-14 md:pl-20 transition-all duration-700 ${
        inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {/* Timeline dot */}
      <div
        className={`absolute left-[17px] md:left-[26px] top-5 w-4 h-4 rounded-full border-2 transition-colors ${
          exp.current
            ? 'bg-brown-600 border-brown-400 shadow-md shadow-brown-300/50'
            : 'bg-beige-50 border-brown-300'
        }`}
      />

      <div
        className={`p-6 rounded-2xl border transition-all duration-300 hover:shadow-md group ${
          exp.current
            ? 'bg-brown-900 border-brown-700'
            : 'bg-white border-beige-200 hover:border-brown-200'
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Briefcase
                size={13}
                className={exp.current ? 'text-brown-300' : 'text-brown-400'}
              />
              <h3
                className={`font-semibold text-sm tracking-wide ${
                  exp.current ? 'text-beige-100' : 'text-brown-900'
                }`}
              >
                {exp.company}
              </h3>
              {exp.current && (
                <span className="px-2 py-0.5 text-xs bg-brown-500/50 text-brown-200 rounded-full border border-brown-500/40">
                  Actuel
                </span>
              )}
            </div>
            {exp.subtitle && (
              <p className={`text-xs mb-1 font-light ${exp.current ? 'text-brown-300' : 'text-brown-400'}`}>
                {exp.subtitle}
              </p>
            )}
            <p
              className={`text-xs font-medium italic ${
                exp.current ? 'text-brown-300' : 'text-brown-500'
              }`}
            >
              {exp.role}
            </p>
          </div>
          <div className={`flex items-center gap-1.5 text-xs ${exp.current ? 'text-brown-400' : 'text-brown-400'}`}>
            <Calendar size={11} />
            <span>{exp.period}</span>
            <span className="text-brown-300">·</span>
            <span>{exp.duration}</span>
          </div>
        </div>

        <ul className="space-y-1.5 mt-3">
          {exp.tasks.map(task => (
            <li key={task} className="flex items-start gap-2">
              <span
                className={`mt-1.5 w-1 h-1 rounded-full flex-shrink-0 ${
                  exp.current ? 'bg-brown-400' : 'bg-brown-300'
                }`}
              />
              <span
                className={`text-sm font-light leading-relaxed ${
                  exp.current ? 'text-beige-200' : 'text-brown-600'
                }`}
              >
                {task}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
