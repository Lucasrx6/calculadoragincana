import Link from 'next/link';
import BandeirinhasSVG from './BandeirinhasSVG';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-xl bg-night-900/60 border-b border-white/10">
      {/* Decorative Flags */}
      <div className="absolute top-0 left-0 w-full overflow-hidden pointer-events-none opacity-60">
        <BandeirinhasSVG />
      </div>

      <div className="max-w-6xl mx-auto px-4 pt-10 pb-4 flex flex-col items-center gap-1 relative z-10">
        <h1 className="font-display text-3xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-neon-yellow to-neon-red drop-shadow-[0_0_15px_rgba(255,42,84,0.5)] text-center leading-tight tracking-wide font-bold">
          GINCANA COPA JUNINA 2026
        </h1>
        <p className="font-body text-xs md:text-sm text-neon-yellow/80 text-center font-medium tracking-widest uppercase">
          CEFLOG · Calculadora de Pontos
        </p>
      </div>

      {/* Navigation */}
      <nav className="w-full border-t border-white/5 bg-night-800/30 backdrop-blur-md" aria-label="Navegação principal">
        <div className="max-w-6xl mx-auto flex justify-center gap-2 sm:gap-6 px-4 py-3">
          {[
            { href: '/', label: 'Ranking', icon: '🏆' },
            { href: '/calculadora', label: 'Calculadora', icon: '🧮' },
            { href: '/configuracoes', label: 'Configurações', icon: '⚙️' },
          ].map(({ href, label, icon }) => (
            <Link
              key={href}
              href={href}
              className="group flex items-center gap-2 font-body text-sm font-semibold text-slate-300 hover:text-white px-4 py-2 rounded-full transition-all duration-300 hover:bg-white/10 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]"
            >
              <span className="opacity-70 group-hover:opacity-100 transition-opacity">{icon}</span>
              <span className="hidden sm:inline">{label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
