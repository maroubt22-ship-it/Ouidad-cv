import { useInView } from '../hooks/useInView';
import { Mail, Phone, MapPin, Linkedin, ArrowRight } from 'lucide-react';

const contacts = [
  {
    icon: Phone,
    label: 'Téléphone',
    value: '+212 613 07 11 70',
    href: 'tel:+212613071170',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'Widadtmsir@gmail.com',
    href: 'mailto:Widadtmsir@gmail.com',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'RHESSAM Ouidad',
    href: '#',
  },
  {
    icon: MapPin,
    label: 'Localisation',
    value: 'Kenitra, Maroc',
    href: '#',
  },
];

export default function Contact() {
  const { ref, inView } = useInView();

  return (
    <section id="contact" ref={ref} className="py-24 bg-beige-50">
      <div className="max-w-6xl mx-auto px-6">
        <div
          className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-px bg-brown-400" />
            <p className="text-brown-500 text-sm tracking-[0.25em] uppercase font-light">Contact</p>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-brown-900 mb-4">Travaillons Ensemble</h2>
          <p className="text-brown-500 font-light text-lg max-w-xl mb-12">
            Disponible pour des opportunités en développement, data, IA et réseaux informatiques. N'hésitez pas à me contacter.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Contact cards */}
          <div
            className={`grid sm:grid-cols-2 gap-4 transition-all duration-700 delay-100 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
          >
            {contacts.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                className="group flex flex-col gap-3 p-5 bg-white border border-beige-200 rounded-xl hover:border-brown-300 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="w-10 h-10 rounded-lg bg-beige-100 flex items-center justify-center group-hover:bg-brown-800 transition-colors duration-300">
                  <Icon size={17} className="text-brown-600 group-hover:text-beige-100 transition-colors duration-300" />
                </div>
                <div>
                  <p className="text-xs text-brown-400 uppercase tracking-widest font-light mb-0.5">{label}</p>
                  <p className="text-sm text-brown-800 font-medium break-all">{value}</p>
                </div>
              </a>
            ))}
          </div>

          {/* CTA Panel */}
          <div
            className={`transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
          >
            <div className="p-8 md:p-10 bg-brown-900 rounded-2xl text-center">
              <div className="w-16 h-16 rounded-full bg-brown-700 flex items-center justify-center mx-auto mb-6">
                <Mail size={24} className="text-beige-200" />
              </div>
              <h3 className="font-serif text-2xl text-beige-50 mb-3">Envoyez-moi un message</h3>
              <p className="text-brown-300 font-light text-sm mb-6 leading-relaxed">
                Je suis ouverte aux nouvelles opportunités professionnelles, collaborations et projets innovants.
              </p>
              <a
                href="mailto:Widadtmsir@gmail.com"
                className="inline-flex items-center gap-2 bg-beige-100 text-brown-900 px-6 py-3 rounded-full text-sm font-medium hover:bg-beige-200 transition-all duration-300 hover:shadow-lg hover:shadow-brown-900/30 group"
              >
                Me contacter
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
