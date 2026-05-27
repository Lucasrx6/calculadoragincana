import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-fogueira-dark text-kraft-200 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
          <div>
            <p className="font-display text-bandeira-yellow mb-2">🎪 Gincana 2026</p>
            <p className="font-body text-xs text-kraft-300/70">
              Calculadora de pontos da Copa Junina do CEFLOG.
            </p>
          </div>
          <div>
            <p className="font-body text-xs font-bold text-kraft-300 uppercase tracking-wide mb-2">
              Navegação
            </p>
            <ul className="space-y-1">
              {[
                { href: '/', label: '🏆 Ranking' },
                { href: '/calculadora', label: '🧮 Calculadora' },
                { href: '/configuracoes', label: '⚙️ Configurações' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="font-body text-xs text-kraft-300/70 hover:text-bandeira-yellow transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-body text-xs font-bold text-kraft-300 uppercase tracking-wide mb-2">
              Escola
            </p>
            <p className="font-body text-xs text-kraft-300/70">
              Centro de Ensino Fundamental<br />Lobo Guará — CEFLOG<br />Brasília · DF · 2026
            </p>
          </div>
        </div>
        <div className="border-t border-kraft-200/10 pt-4 text-center">
          <p className="font-body text-xs text-kraft-300/40">
            Preços estimados em supermercados do DF (Carrefour, Atacadão, Big Box, Comper) — mai/2026.
          </p>
        </div>
      </div>
    </footer>
  );
}
