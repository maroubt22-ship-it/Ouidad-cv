import { useInView } from '../hooks/useInView';
import { User, Target, Zap } from 'lucide-react';

export default function About() {
  const { ref, inView } = useInView();

  const qualities = [
    { icon: User,   title: 'Bon relationnel',       desc: 'Sens du service et communication efficace avec les équipes et les clients.' },
    { icon: Target, title: 'Organisation & rigueur', desc: 'Gestion méthodique des projets techniques avec précision et soin du détail.' },
    { icon: Zap,    title: "Capacité d'adaptation",  desc: 'Apprentissage rapide des nouvelles technologies et environnements de travail.' },
  ];

  return (
    <section id="about" ref={ref} className="py-24 bg-beige-50">
      <div className="max-w-6xl mx-auto px-6">
        <div
          className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-px bg-brown-400" />
            <p className="text-brown-500 text-sm tracking-[0.25em] uppercase font-light">À propos</p>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-brown-900 mb-12">Mon Profil</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Photo */}
          <div
            className={`transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
          >
            <div className="relative">
              <div className="absolute -inset-3 rounded-xl bg-gradient-to-br from-brown-400/40 to-brown-600/20 blur-xl" />
              <div className="relative rounded-xl overflow-hidden border border-brown-300/60 shadow-lg">
                <img
                  src="/image copy.png"
                  alt="Rhessam Ouidad"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brown-900/10 to-transparent" />
              </div>
            </div>
          </div>

          <div
            className={`transition-all duration-700 delay-100 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
          >
            <div className="prose prose-lg text-brown-700 leading-relaxed space-y-4">
              <p className="text-lg font-light leading-[1.8]">
                Dotée d'une expertise solide en réseaux informatiques, j'interviens sur l'installation, la configuration et la maintenance des infrastructures système.
              </p>
              <p className="text-base font-light leading-[1.8] text-brown-600">
                En parallèle, je poursuis activement une formation en intelligence artificielle et analyse de données, approfondissant mes compétences en Python, Power BI et GitHub. Je suis passionnée par l'exploration des outils d'IA modernes tels que Gemini, DeepSeek et Claude.
              </p>
              <p className="text-base font-light leading-[1.8] text-brown-600">
                Mon parcours pluridisciplinaire — du support informatique à l'analyse de données — me permet d'apporter une vision transversale et pragmatique aux défis technologiques actuels.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {['Python', 'Power BI', 'GitHub', 'Cisco', 'IA / Machine Learning', 'Réseaux IT', 'Full Stack'].map(tag => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs text-brown-700 bg-brown-100 border border-brown-200 rounded-full tracking-wide"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div
            className={`transition-all duration-700 delay-300 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
          >
            <div className="space-y-5">
              {qualities.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="flex gap-4 p-5 bg-white border border-beige-200 rounded-xl hover:border-brown-200 hover:shadow-sm transition-all duration-300 group"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-brown-100 flex items-center justify-center group-hover:bg-brown-500 transition-colors duration-300">
                    <Icon size={18} className="text-brown-600 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-brown-800 mb-1">{title}</h3>
                    <p className="text-xs text-brown-500 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
