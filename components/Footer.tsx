import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-night-900/80 backdrop-blur-md border-t border-white/5 text-slate-300 mt-16 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-neon-yellow/30 to-transparent" />
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
          <div>
            <p className="font-display text-neon-yellow mb-3 text-lg drop-shadow-[0_0_8px_rgba(255,215,0,0.5)]">🎪 Gincana 2026</p>
            <p className="font-body text-sm text-slate-400">
              Calculadora de pontos da Copa Junina do CEFLOG.
            </p>
          </div>
          <div>
            <p className="font-body text-xs font-bold text-white uppercase tracking-wider mb-4">
              Navegação
            </p>
            <ul className="space-y-2">
              {[
                { href: '/', label: '🏆 Ranking' },
                { href: '/calculadora', label: '🧮 Calculadora' },
                { href: '/configuracoes', label: '⚙️ Configurações' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="font-body text-sm text-slate-400 hover:text-neon-yellow hover:drop-shadow-[0_0_5px_rgba(255,215,0,0.5)] transition-all">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-body text-xs font-bold text-white uppercase tracking-wider mb-4">
              Escola
            </p>
            <p className="font-body text-sm text-slate-400 leading-relaxed">
              Centro de Ensino Fundamental<br />Lobo Guará — CEFLOG<br />Brasília · DF · 2026
            </p>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 text-center">
          <p className="font-body text-xs text-slate-500">
            Preços estimados em supermercados do DF (Carrefour, Atacadão, Big Box, Comper) — mai/2026.
          </p>
        </div>
      </div>
    </footer>
  );
}
