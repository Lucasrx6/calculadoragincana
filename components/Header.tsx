import Link from 'next/link';
import BandeirinhasSVG from './BandeirinhasSVG';

export default function Header() {
  return (
    <header className="bg-bandeira-red shadow-md">
      {/* Bandeirinhas decorativas */}
      <div className="bg-kraft-100 pt-2">
        <BandeirinhasSVG />
      </div>

      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col items-center gap-1">
        <h1 className="font-display text-2xl md:text-3xl text-white text-center leading-tight">
          🎪 Gincana Copa Junina 2026
        </h1>
        <p className="font-body text-xs md:text-sm text-red-200 text-center font-semibold">
          CEFLOG · Calculadora de Pontos
        </p>
      </div>

      {/* Navigation */}
      <nav className="bg-bandeira-redDark" aria-label="Navegação principal">
        <div className="max-w-6xl mx-auto px-4 flex gap-0">
          {[
            { href: '/', label: '🏆 Ranking' },
            { href: '/calculadora', label: '🧮 Calculadora' },
            { href: '/configuracoes', label: '⚙️ Configurações' },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="font-body text-sm font-bold text-red-200 hover:text-white hover:bg-bandeira-red px-4 py-2.5 transition-colors"
            >
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
