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
      className="bg-kraft-100 rounded-2xl shadow-chunky p-5 flex flex-col gap-3 hover:-translate-y-1 transition-transform duration-200 animate-rise relative"
      style={{ animationDelay: `${Math.min(posicao - 1, 18) * 50}ms`, opacity: 0 }}
    >
      {/* Position badge */}
      <div className="absolute top-3 left-3">
        {medal ? (
          <span className="text-xl leading-none">{medal}</span>
        ) : (
          <span className="font-display text-sm text-fogueira/50 bg-kraft-200 rounded-full w-7 h-7 flex items-center justify-center">
            #{posicao}
          </span>
        )}
      </div>

      {/* Category icon */}
      <div className="flex justify-center mt-2">
        <span
          className={`w-12 h-12 rounded-full flex items-center justify-center ${cat.bgClass}`}
          aria-label={cat.label}
        >
          <Icon size={24} className={cat.textClass} strokeWidth={2} />
        </span>
      </div>

      {/* Item info */}
      <div className="text-center">
        <p className="font-body font-bold text-fogueira-dark text-sm leading-snug">{item.nome}</p>
        <p className="font-body text-xs text-fogueira/60 mt-0.5">{item.quantidade}</p>
      </div>

      {/* Stats */}
      <div className="flex justify-between text-sm font-body">
        <span className="text-fogueira/70">
          <span className="font-bold text-fogueira">{item.pontos}</span> pts
        </span>
        <span className="text-fogueira/70">
          {formatCurrency(item.precoMedio)}
        </span>
      </div>

      {/* Efficiency highlight */}
      <div className="bg-fogueira-dark rounded-xl py-2 text-center">
        <p className="font-display text-bandeira-yellow text-xl leading-none">
          {ptsPerReal.toFixed(0)}
        </p>
        <p className="font-body text-kraft-300 text-xs mt-0.5">pts / R$</p>
      </div>

      <BadgeAvaliacao avaliacao={avaliacao} />
    </div>
  );
}
