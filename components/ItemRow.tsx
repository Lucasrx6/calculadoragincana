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
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
        qty > 0 
          ? 'bg-neon-yellow/10 border border-neon-yellow/30 shadow-[0_0_15px_rgba(255,215,0,0.1)]' 
          : 'bg-white/5 border border-white/10 hover:bg-white/10'
      }`}
    >
      {/* Icon */}
      <span
        className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 bg-night-800 border border-white/10`}
        aria-label={cat.label}
      >
        <Icon size={20} className={qty > 0 ? 'text-neon-yellow drop-shadow-[0_0_5px_rgba(255,215,0,0.8)]' : 'text-slate-400'} strokeWidth={1.5} />
      </span>

      {/* Name & meta */}
      <div className="flex-1 min-w-0">
        <p className="font-body font-semibold text-white text-sm leading-snug truncate">
          {item.nome}
        </p>
        <p className="font-body text-xs text-slate-400 mt-0.5">
          {item.quantidade} · {item.pontos} pts · {formatCurrency(item.precoMedio)} ·{' '}
          <span className="text-neon-yellow/80 font-semibold">{ptsPerReal.toFixed(0)} pts/R$</span>
        </p>
      </div>

      {/* Qty controls */}
      <div className="flex items-center gap-1 flex-shrink-0">
        <button
          onClick={dec}
          disabled={qty === 0}
          aria-label={`Diminuir quantidade de ${item.nome}`}
          className="w-9 h-9 flex items-center justify-center rounded-lg bg-night-800/80 border border-white/10 text-slate-300 hover:text-white hover:border-white/30 disabled:opacity-30 disabled:hover:border-white/10 transition-colors active:scale-95"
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
          className="w-12 h-9 text-center font-body font-bold text-sm text-white bg-night-900 border border-white/10 rounded-lg focus:outline-none focus:border-neon-yellow focus:shadow-[0_0_10px_rgba(255,215,0,0.3)] transition-all"
        />
        <button
          onClick={inc}
          aria-label={`Aumentar quantidade de ${item.nome}`}
          className="w-9 h-9 flex items-center justify-center rounded-lg bg-night-800/80 border border-white/10 text-slate-300 hover:text-white hover:border-white/30 transition-colors active:scale-95"
        >
          <Plus size={14} strokeWidth={2.5} />
        </button>
      </div>

      {/* Subtotals */}
      {qty > 0 && (
        <div className="text-right flex-shrink-0 hidden sm:block min-w-[80px]">
          <p className="font-body font-bold text-sm text-neon-yellow drop-shadow-[0_0_5px_rgba(255,215,0,0.5)]">{subtotalPts.toLocaleString('pt-BR')} pts</p>
          <p className="font-body text-xs text-slate-400">{formatCurrency(subtotalReal)}</p>
        </div>
      )}
    </div>
  );
}
