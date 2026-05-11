export default function Footer() {
  return (
    <footer className="bg-brown-900 border-t border-brown-800 py-8 text-center">
      <p className="font-serif text-brown-400 text-sm italic">Rhessam Ouidad</p>
      <p className="text-brown-600 text-xs mt-1 tracking-widest uppercase font-light">
        Développeuse Full Stack &amp; Technicienne Réseaux
      </p>
      <div className="w-8 h-px bg-brown-700 mx-auto mt-4" />
      <p className="text-brown-700 text-xs mt-3 font-light">
        © {new Date().getFullYear()} — Kenitra, Maroc
      </p>
    </footer>
  );
}
