import type { Item } from '@/lib/types';
import { pontosPorReal, avaliarItem, formatCurrency } from '@/lib/calculations';
import { getIcon } from '@/lib/iconMap';
import { categoryConfig } from '@/lib/categoryConfig';
import BadgeAvaliacao from './BadgeAvaliacao';

interface ItemCardProps {
  item: Item;
  posicao: number;
}

const medalEmoji: Record<number, string> = { 1: '🥇', 2: '🥈', 3: '🥉' };

export default function ItemCard({ item, posicao }: ItemCardProps) {
  const ptsPerReal = pontosPorReal(item.pontos, item.precoMedio);
  const avaliacao = avaliarItem(ptsPerReal);
  const cat = categoryConfig[item.categoria];
  const Icon = getIcon(item.icone);
  const medal = medalEmoji[posicao];

  return (
    <div
      className="glass-panel p-5 flex flex-col gap-3 group hover:-translate-y-1 hover:border-white/30 hover:shadow-[0_8px_30px_rgba(255,255,255,0.1)] transition-all duration-300 animate-rise relative overflow-hidden"
      style={{ animationDelay: `${Math.min(posicao - 1, 18) * 50}ms`, opacity: 0 }}
    >
      {/* Glow effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Position badge */}
      <div className="absolute top-3 left-3 z-10">
        {medal ? (
          <span className="text-2xl leading-none drop-shadow-md">{medal}</span>
        ) : (
          <span className="font-display text-xs text-white/70 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full w-7 h-7 flex items-center justify-center">
            #{posicao}
          </span>
        )}
      </div>

      {/* Category icon */}
      <div className="flex justify-center mt-2 relative">
        <div className="absolute inset-0 bg-neon-yellow opacity-20 blur-xl rounded-full scale-150 group-hover:scale-110 transition-transform duration-500"></div>
        <span
          className={`w-14 h-14 rounded-full flex items-center justify-center bg-night-800/80 border border-white/10 backdrop-blur-md relative z-10 shadow-lg`}
          aria-label={cat.label}
        >
          <Icon size={28} className="text-neon-yellow" strokeWidth={1.5} />
        </span>
      </div>

      {/* Item info */}
      <div className="text-center relative z-10">
        <p className="font-body font-bold text-white text-base leading-snug">{item.nome}</p>
        <p className="font-body text-xs text-slate-400 mt-0.5">{item.quantidade}</p>
      </div>

      {/* Stats */}
      <div className="flex justify-between text-sm font-body relative z-10 bg-black/20 rounded-lg p-2 border border-white/5">
        <span className="text-slate-300">
          <span className="font-bold text-white">{item.pontos}</span> pts
        </span>
        <span className="text-slate-300">
          {formatCurrency(item.precoMedio)}
        </span>
      </div>

      {/* Efficiency highlight */}
      <div className="bg-gradient-to-br from-neon-yellow/20 to-transparent border border-neon-yellow/20 rounded-xl py-3 text-center relative z-10 backdrop-blur-sm group-hover:border-neon-yellow/40 transition-colors">
        <p className="font-display text-neon-yellow text-2xl leading-none drop-shadow-[0_0_8px_rgba(255,215,0,0.5)]">
          {ptsPerReal.toFixed(0)}
        </p>
        <p className="font-body text-white/60 text-xs mt-1 uppercase tracking-wider font-semibold">pts / R$</p>
      </div>

      <div className="relative z-10 flex justify-center mt-1">
        <BadgeAvaliacao avaliacao={avaliacao} />
      </div>
    </div>
  );
}
