'use client';

import { Minus, Plus } from 'lucide-react';
import type { Item } from '@/lib/types';
import { pontosPorReal, formatCurrency } from '@/lib/calculations';
import { getIcon } from '@/lib/iconMap';
import { categoryConfig } from '@/lib/categoryConfig';

interface ItemRowProps {
  item: Item;
  qty: number;
  onQtyChange: (id: string, qty: number) => void;
}

export default function ItemRow({ item, qty, onQtyChange }: ItemRowProps) {
  const cat = categoryConfig[item.categoria];
  const Icon = getIcon(item.icone);
  const ptsPerReal = pontosPorReal(item.pontos, item.precoMedio);
  const subtotalPts = item.pontos * qty;
  const subtotalReal = item.precoMedio * qty;

  const dec = () => onQtyChange(item.id, Math.max(0, qty - 1));
  const inc = () => onQtyChange(item.id, qty + 1);

  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
        qty > 0 ? 'bg-bandeira-yellow/10 border border-bandeira-yellow/30' : 'bg-kraft-100 border border-transparent'
      }`}
    >
      {/* Icon */}
      <span
        className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${cat.bgClass}`}
        aria-label={cat.label}
      >
        <Icon size={18} className={cat.textClass} strokeWidth={2} />
      </span>

      {/* Name & meta */}
      <div className="flex-1 min-w-0">
        <p className="font-body font-semibold text-fogueira-dark text-sm leading-snug truncate">
          {item.nome}
        </p>
        <p className="font-body text-xs text-fogueira/50">
          {item.quantidade} · {item.pontos} pts · {formatCurrency(item.precoMedio)} ·{' '}
          <span className="text-fogueira/70 font-semibold">{ptsPerReal.toFixed(0)} pts/R$</span>
        </p>
      </div>

      {/* Qty controls */}
      <div className="flex items-center gap-1 flex-shrink-0">
        <button
          onClick={dec}
          disabled={qty === 0}
          aria-label={`Diminuir quantidade de ${item.nome}`}
          className="w-9 h-9 flex items-center justify-center rounded-lg bg-kraft-200 hover:bg-bandeira-yellow disabled:opacity-30 transition-colors active:scale-95"
        >
          <Minus size={14} strokeWidth={2.5} />
        </button>
        <input
          type="number"
          inputMode="numeric"
          min={0}
          value={qty}
          onChange={(e) => {
            const val = parseInt(e.target.value);
            onQtyChange(item.id, isNaN(val) || val < 0 ? 0 : val);
          }}
          aria-label={`Quantidade de ${item.nome}`}
          className="w-12 h-9 text-center font-body font-bold text-sm text-fogueira-dark bg-white border border-kraft-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-bandeira-yellow"
        />
        <button
          onClick={inc}
          aria-label={`Aumentar quantidade de ${item.nome}`}
          className="w-9 h-9 flex items-center justify-center rounded-lg bg-kraft-200 hover:bg-bandeira-yellow transition-colors active:scale-95"
        >
          <Plus size={14} strokeWidth={2.5} />
        </button>
      </div>

      {/* Subtotals */}
      {qty > 0 && (
        <div className="text-right flex-shrink-0 hidden sm:block min-w-[80px]">
          <p className="font-body font-bold text-sm text-fogueira-dark">{subtotalPts.toLocaleString('pt-BR')} pts</p>
          <p className="font-body text-xs text-fogueira/60">{formatCurrency(subtotalReal)}</p>
        </div>
      )}
    </div>
  );
}
