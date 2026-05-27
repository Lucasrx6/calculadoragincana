'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Calculator, SlidersHorizontal } from 'lucide-react';
import type { Item, Categoria } from '@/lib/types';
import { getItens } from '@/lib/storage';
import { rankearItens } from '@/lib/calculations';
import { categoryConfig } from '@/lib/categoryConfig';
import ItemCard from '@/components/ItemCard';

const CATEGORIAS: { value: 'all' | Categoria; label: string }[] = [
  { value: 'all', label: '🎪 Todos' },
  { value: 'alimento', label: '🌽 Alimentos' },
  { value: 'bebida', label: '🥤 Bebidas' },
  { value: 'condimento', label: '🫙 Condimentos' },
  { value: 'descartavel', label: '📦 Descartáveis' },
];

function SkeletonCard() {
  return (
    <div className="glass-panel p-5 animate-pulse h-52 bg-white/5 border-white/5" />
  );
}

export default function HomePage() {
  const [mounted, setMounted] = useState(false);
  const [itens, setItens] = useState<Item[]>([]);
  const [categoria, setCategoria] = useState<'all' | Categoria>('all');

  useEffect(() => {
    setItens(getItens());
    setMounted(true);
  }, []);

  const ranked = rankearItens(itens);
  const top3 = ranked.slice(0, 3);
  const filtered = categoria === 'all' ? ranked : ranked.filter((i) => i.categoria === categoria);

  if (!mounted) {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => <SkeletonCard key={i} />)}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {/* Hero headline */}
      <div className="text-center space-y-3 pt-6 pb-2">
        <h2 className="font-display text-4xl md:text-5xl text-white drop-shadow-md">
          🏆 Melhores Opções
        </h2>
        <p className="font-body text-slate-300 text-sm md:text-base max-w-md mx-auto">
          Itens com melhor relação pontos / R$ — compre estes primeiro para maximizar sua pontuação!
        </p>
      </div>

      {/* Podium — top 3 */}
      {top3.length > 0 && (
        <section aria-label="Pódio — top 3 itens">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 relative">
            <div className="absolute inset-0 bg-neon-yellow/5 blur-3xl rounded-full pointer-events-none" />
            {top3.map((item, idx) => (
              <ItemCard key={item.id} item={item} posicao={idx + 1} />
            ))}
          </div>
        </section>
      )}

      {/* CTA buttons */}
      <div className="flex flex-wrap gap-4 justify-center py-4">
        <Link
          href="/calculadora"
          className="relative group inline-flex items-center gap-2 bg-gradient-to-r from-neon-red to-neon-redDark text-white font-body font-bold px-8 py-4 rounded-full shadow-[0_0_20px_rgba(255,42,84,0.4)] hover:shadow-[0_0_30px_rgba(255,42,84,0.6)] hover:scale-105 active:scale-95 transition-all duration-300 overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/20 w-full translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-12" />
          <Calculator size={20} /> <span className="tracking-wide">ABRIR CALCULADORA</span>
        </Link>
        <Link
          href="/configuracoes"
          className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 text-white font-body font-bold px-8 py-4 rounded-full shadow-lg hover:bg-white/10 hover:border-white/20 hover:scale-105 active:scale-95 transition-all duration-300"
        >
          <SlidersHorizontal size={20} /> <span className="tracking-wide">CONFIGURAÇÕES</span>
        </Link>
      </div>

      {/* Full ranking */}
      <section className="bg-night-800/30 border border-white/5 rounded-3xl p-6 sm:p-8 backdrop-blur-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8">
          <h2 className="font-display text-3xl text-white">Ranking Completo</h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoria">
            {CATEGORIAS.map(({ value, label }) => (
              <button
                key={value}
                onClick={() => setCategoria(value)}
                className={`font-body text-xs font-bold px-4 py-2 rounded-full border transition-all duration-300 ${
                  categoria === value
                    ? 'bg-neon-yellow text-night-900 border-neon-yellow shadow-[0_0_15px_rgba(255,215,0,0.4)]'
                    : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="text-center font-body text-slate-500 py-12">Nenhum item nesta categoria.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((item) => {
              const pos = ranked.indexOf(item) + 1;
              return <ItemCard key={item.id} item={item} posicao={pos} />;
            })}
          </div>
        )}
      </section>

      {/* Info box */}
      <div className="bg-gradient-to-br from-neon-green/10 to-transparent border border-neon-green/20 rounded-2xl p-6 backdrop-blur-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-neon-green/10 blur-3xl rounded-full pointer-events-none group-hover:bg-neon-green/20 transition-colors duration-500" />
        <h3 className="font-display text-white text-xl mb-3 flex items-center gap-2">
          <span className="text-neon-green drop-shadow-[0_0_8px_rgba(0,255,163,0.8)]">💡</span> Como usar
        </h3>
        <ul className="font-body text-sm text-slate-300 space-y-2 list-none">
          <li className="flex items-start gap-2">
            <span className="text-neon-green mt-0.5">•</span>
            <span>Items em verde <span className="font-bold text-neon-green drop-shadow-[0_0_5px_rgba(0,255,163,0.5)]">EXCELENTE</span> dão mais pontos por real gasto.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-neon-green mt-0.5">•</span>
            <span>Use a <Link href="/calculadora" className="font-bold text-neon-yellow hover:text-white transition-colors underline decoration-neon-yellow/50 underline-offset-4">Calculadora</Link> para simular seu carrinho de compras.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-neon-green mt-0.5">•</span>
            <span>Preços mudaram? Atualize em <Link href="/configuracoes" className="font-bold text-neon-yellow hover:text-white transition-colors underline decoration-neon-yellow/50 underline-offset-4">Configurações</Link>.</span>
          </li>
        </ul>
      </div>

      {/* Mobile FAB */}
      <Link
        href="/calculadora"
        className="fixed bottom-6 right-6 z-50 md:hidden bg-neon-red text-white rounded-full p-4 shadow-[0_0_20px_rgba(255,42,84,0.6)] hover:scale-110 transition-transform active:scale-95"
        aria-label="Ir para Calculadora"
      >
        <Calculator size={24} />
      </Link>
    </div>
  );
}
