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
    <div className="bg-kraft-100 rounded-2xl shadow-chunky-sm p-5 animate-pulse h-52" />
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
    <div className="space-y-10">
      {/* Hero headline */}
      <div className="text-center space-y-1">
        <h2 className="font-display text-3xl md:text-4xl text-fogueira-dark">
          🏆 Melhores Opções
        </h2>
        <p className="font-body text-fogueira/70 text-sm">
          Itens com melhor relação pontos / R$ — compre estes primeiro!
        </p>
      </div>

      {/* Podium — top 3 */}
      {top3.length > 0 && (
        <section aria-label="Pódio — top 3 itens">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {top3.map((item, idx) => (
              <ItemCard key={item.id} item={item} posicao={idx + 1} />
            ))}
          </div>
        </section>
      )}

      {/* CTA buttons */}
      <div className="flex flex-wrap gap-3 justify-center">
        <Link
          href="/calculadora"
          className="inline-flex items-center gap-2 bg-bandeira-red text-white font-body font-bold px-6 py-3 rounded-full shadow-chunky-sm hover:bg-bandeira-redDark hover:scale-105 active:scale-95 transition-all"
        >
          <Calculator size={18} /> Abrir Calculadora
        </Link>
        <Link
          href="/configuracoes"
          className="inline-flex items-center gap-2 bg-kraft-200 text-fogueira-dark font-body font-bold px-6 py-3 rounded-full shadow-chunky-sm hover:bg-kraft-300 hover:scale-105 active:scale-95 transition-all"
        >
          <SlidersHorizontal size={18} /> Configurações
        </Link>
      </div>

      {/* Full ranking */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <h2 className="font-display text-2xl text-fogueira-dark">Ranking Completo</h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoria">
            {CATEGORIAS.map(({ value, label }) => (
              <button
                key={value}
                onClick={() => setCategoria(value)}
                className={`font-body text-xs font-bold px-3 py-1.5 rounded-full border transition-colors ${
                  categoria === value
                    ? 'bg-fogueira-dark text-white border-fogueira-dark'
                    : 'bg-kraft-100 text-fogueira border-kraft-200 hover:border-fogueira/40'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="text-center font-body text-fogueira/60 py-12">Nenhum item nesta categoria.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((item) => {
              const pos = ranked.indexOf(item) + 1;
              return <ItemCard key={item.id} item={item} posicao={pos} />;
            })}
          </div>
        )}
      </section>

      {/* Info box */}
      <div className="bg-bandeira-yellow/20 border border-bandeira-yellow rounded-2xl p-5">
        <h3 className="font-display text-fogueira-dark text-lg mb-2">💡 Como usar</h3>
        <ul className="font-body text-sm text-fogueira/80 space-y-1 list-disc list-inside">
          <li>Items em verde <span className="font-bold text-bandeira-greenDark">EXCELENTE</span> dão mais pontos por real gasto.</li>
          <li>Use a <Link href="/calculadora" className="font-bold text-bandeira-red underline">Calculadora</Link> para simular seu carrinho de compras.</li>
          <li>Preços mudaram? Atualize em <Link href="/configuracoes" className="font-bold text-bandeira-red underline">Configurações</Link>.</li>
        </ul>
      </div>

      {/* Mobile FAB */}
      <Link
        href="/calculadora"
        className="fixed bottom-6 right-6 z-50 md:hidden bg-bandeira-red text-white rounded-full p-4 shadow-xl hover:bg-bandeira-redDark transition-colors active:scale-95"
        aria-label="Ir para Calculadora"
      >
        <Calculator size={24} />
      </Link>
    </div>
  );
}
