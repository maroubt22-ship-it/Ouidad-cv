import { useInView } from '../hooks/useInView';
import { Database, Wifi } from 'lucide-react';

const dataSkills = [
  { name: 'Python — Analyse de données', level: 70 },
  { name: 'Power BI — Visualisation',    level: 75 },
  { name: 'GitHub',                       level: 65 },
  { name: 'Outils IA (Gemini, DeepSeek, Claude)', level: 80 },
];

const networkSkills = [
  { name: 'Installation & configuration systèmes', level: 90 },
  { name: 'Maintenance matériel et logiciels',      level: 88 },
  { name: 'Cisco — Réseaux',                         level: 82 },
  { name: 'Support interne & à distance',            level: 85 },
];

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const { ref, inView } = useInView();

  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className="group">
      <div className="flex justify-between mb-1.5">
        <span className="text-sm text-brown-700 font-light">{name}</span>
        <span className="text-xs text-brown-400 font-light">{level}%</span>
      </div>
      <div className="h-1.5 bg-beige-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-brown-500 to-brown-400 rounded-full transition-all duration-1000 ease-out"
          style={{
            width: inView ? `${level}%` : '0%',
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const { ref, inView } = useInView();

  return (
    <section id="skills" ref={ref} className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div
          className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-px bg-brown-400" />
            <p className="text-brown-500 text-sm tracking-[0.25em] uppercase font-light">Expertise</p>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-brown-900 mb-12">Compétences Techniques</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Data & IA */}
          <div
            className={`transition-all duration-700 delay-100 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="p-8 bg-beige-50 border border-beige-200 rounded-2xl h-full">
              <div className="flex items-center gap-3 mb-7">
                <div className="w-10 h-10 rounded-xl bg-brown-800 flex items-center justify-center">
                  <Database size={18} className="text-beige-100" />
                </div>
                <div>
                  <h3 className="font-semibold text-brown-900 text-sm tracking-wide uppercase">Data & IA</h3>
                  <p className="text-xs text-brown-400 font-light">Analyse & Intelligence Artificielle</p>
                </div>
              </div>
              <div className="space-y-5">
                {dataSkills.map((skill, i) => (
                  <SkillBar key={skill.name} {...skill} delay={i * 150} />
                ))}
              </div>
            </div>
          </div>

          {/* Réseaux & IT */}
          <div
            className={`transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="p-8 bg-brown-900 border border-brown-700 rounded-2xl h-full">
              <div className="flex items-center gap-3 mb-7">
                <div className="w-10 h-10 rounded-xl bg-brown-600 flex items-center justify-center">
                  <Wifi size={18} className="text-beige-100" />
                </div>
                <div>
                  <h3 className="font-semibold text-beige-100 text-sm tracking-wide uppercase">Réseaux & Support IT</h3>
                  <p className="text-xs text-brown-300 font-light">Infrastructure & Systèmes</p>
                </div>
              </div>
              <div className="space-y-5">
                {networkSkills.map((skill, i) => (
                  <div key={skill.name} className="group">
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm text-beige-200 font-light">{skill.name}</span>
                      <span className="text-xs text-brown-300 font-light">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-brown-700 rounded-full overflow-hidden">
                      <SkillBarInner level={skill.level} delay={i * 150} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Languages spoken */}
        <div
          className={`mt-10 transition-all duration-700 delay-300 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="p-8 bg-beige-50 border border-beige-200 rounded-2xl">
            <h3 className="font-semibold text-brown-800 text-sm tracking-[0.2em] uppercase mb-6">Langues</h3>
            <div className="grid grid-cols-3 gap-6">
              {[
                { lang: 'Arabe',   level: 'Langue maternelle', pct: 100 },
                { lang: 'Français', level: 'Courant',           pct: 85  },
                { lang: 'Anglais',  level: 'Intermédiaire',     pct: 55  },
              ].map(({ lang, level, pct }) => (
                <div key={lang} className="text-center">
                  <div className="relative w-16 h-16 mx-auto mb-3">
                    <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                      <circle cx="18" cy="18" r="15.9" fill="none" stroke="#EDE4D0" strokeWidth="2.5" />
                      <circle
                        cx="18" cy="18" r="15.9"
                        fill="none"
                        stroke="#8B6B3D"
                        strokeWidth="2.5"
                        strokeDasharray={`${pct} ${100 - pct}`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-brown-700">
                      {pct}%
                    </span>
                  </div>
                  <p className="font-semibold text-brown-800 text-sm">{lang}</p>
                  <p className="text-xs text-brown-400 font-light">{level}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillBarInner({ level, delay }: { level: number; delay: number }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="h-full bg-gradient-to-r from-beige-300 to-beige-400 rounded-full transition-all duration-1000 ease-out"
      style={{ width: inView ? `${level}%` : '0%', transitionDelay: `${delay}ms` }}
    />
  );
}
