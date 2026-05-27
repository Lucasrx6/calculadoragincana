'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Target, DollarSign, Zap, ShoppingCart, Trash2, Sparkles, ChevronDown } from 'lucide-react';
import type { Item } from '@/lib/types';
import { getItens, getCarrinho, salvarCarrinho } from '@/lib/storage';
import {
  rankearItens,
  calcularResumo,
  sugerirCarrinhoPorOrcamento,
  formatCurrency,
  formatPoints,
} from '@/lib/calculations';
import StatCard from '@/components/StatCard';
import ItemRow from '@/components/ItemRow';
import Modal from '@/components/Modal';
import { useToast } from '@/components/ToastProvider';

const ORCAMENTOS = [30, 50, 100];

function SkeletonRow() {
  return <div className="h-16 glass-panel animate-pulse bg-white/5 border-white/5" />;
}

export default function CalculadoraPage() {
  const [mounted, setMounted] = useState(false);
  const [itens, setItens] = useState<Item[]>([]);
  const [carrinho, setCarrinho] = useState<Record<string, number>>({});
  const [showClearModal, setShowClearModal] = useState(false);
  const [budgetOpen, setBudgetOpen] = useState(false);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { addToast } = useToast();

  useEffect(() => {
    setItens(getItens());
    setCarrinho(getCarrinho());
    setMounted(true);
  }, []);

  const persistCarrinho = useCallback((cart: Record<string, number>) => {
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => salvarCarrinho(cart), 300);
  }, []);

  const handleQtyChange = useCallback(
    (id: string, qty: number) => {
      setCarrinho((prev) => {
        const next = { ...prev };
        if (qty === 0) {
          delete next[id];
        } else {
          next[id] = qty;
        }
        persistCarrinho(next);
        return next;
      });
    },
    [persistCarrinho]
  );

  const clearCarrinho = () => {
    setCarrinho({});
    salvarCarrinho({});
    setShowClearModal(false);
    addToast('Carrinho limpo!', 'info');
  };

  const aplicarSugestao = (orcamento: number) => {
    const sugestao = sugerirCarrinhoPorOrcamento(orcamento, itens);
    setCarrinho(sugestao);
    salvarCarrinho(sugestao);
    setBudgetOpen(false);
    const resumo = calcularResumo(sugestao, itens);
    addToast(
      `Sugestão R$${orcamento}: ${formatPoints(resumo.totalPontos)} pts por ${formatCurrency(resumo.totalGasto)}`,
      'success'
    );
  };

  const ranked = rankearItens(itens);
  const resumo = calcularResumo(carrinho, itens);

  if (!mounted) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 glass-panel animate-pulse bg-white/5 border-white/5" />
          ))}
        </div>
        <div className="space-y-3">
          {Array.from({ length: 8 }).map((_, i) => <SkeletonRow key={i} />)}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="font-display text-3xl text-white flex items-center gap-2">
          <span className="text-neon-yellow drop-shadow-[0_0_8px_rgba(255,215,0,0.5)]">🧮</span> Calculadora
        </h2>

        {/* Action buttons */}
        <div className="flex gap-3 flex-wrap">
          {/* Budget suggestion */}
          <div className="relative">
            <button
              onClick={() => setBudgetOpen((o) => !o)}
              className="inline-flex items-center gap-2 bg-neon-yellow text-night-900 font-body font-bold text-sm px-5 py-2.5 rounded-full shadow-[0_0_15px_rgba(255,215,0,0.4)] hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.6)] hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <Sparkles size={16} />
              Sugestão por orçamento
              <ChevronDown size={14} className={`transition-transform duration-300 ${budgetOpen ? 'rotate-180' : ''}`} />
            </button>
            {budgetOpen && (
              <div className="absolute right-0 top-full mt-2 bg-night-800 border border-white/10 rounded-2xl shadow-[0_0_30px_rgba(0,0,0,0.8)] z-30 overflow-hidden animate-rise">
                {ORCAMENTOS.map((v) => (
                  <button
                    key={v}
                    onClick={() => aplicarSugestao(v)}
                    className="block w-full text-left px-6 py-3 font-body font-bold text-sm text-slate-300 hover:text-white hover:bg-white/10 transition-colors whitespace-nowrap border-b border-white/5 last:border-0"
                  >
                    R$ {v},00
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Clear cart */}
          <button
            onClick={() => setShowClearModal(true)}
            disabled={resumo.totalUnidades === 0}
            className="inline-flex items-center gap-2 bg-white/5 border border-white/10 text-white font-body font-bold text-sm px-5 py-2.5 rounded-full hover:bg-neon-red hover:border-neon-red hover:shadow-[0_0_15px_rgba(255,42,84,0.4)] disabled:opacity-40 disabled:hover:bg-white/5 disabled:hover:border-white/10 disabled:hover:shadow-none transition-all duration-300"
            aria-label="Limpar carrinho"
          >
            <Trash2 size={16} />
            Limpar
          </button>
        </div>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sticky top-[72px] z-20 bg-night-900/80 backdrop-blur-xl py-4 -mx-4 px-4 border-y border-white/5 shadow-2xl">
        <StatCard
          label="Total de Pontos"
          value={formatPoints(resumo.totalPontos)}
          icon={Target}
          accent="red"
        />
        <StatCard
          label="Total Investido"
          value={formatCurrency(resumo.totalGasto)}
          icon={DollarSign}
          accent="yellow"
        />
        <StatCard
          label="Eficiência Média"
          value={`${resumo.eficienciaMedia.toFixed(0)} pts/R$`}
          icon={Zap}
          accent="green"
        />
        <StatCard
          label="Itens no Carrinho"
          value={`${resumo.totalItens}`}
          sub={`de ${itens.length} disponíveis`}
          icon={ShoppingCart}
          accent="brown"
        />
      </div>

      {/* Items list */}
      <div className="space-y-3 pt-2">
        {ranked.map((item) => (
          <ItemRow
            key={item.id}
            item={item}
            qty={carrinho[item.id] || 0}
            onQtyChange={handleQtyChange}
          />
        ))}
      </div>

      {resumo.totalUnidades > 0 && (
        <div className="bg-gradient-to-r from-night-800 to-night-700 border border-white/10 rounded-3xl p-8 text-center space-y-2 shadow-[0_0_40px_rgba(0,0,0,0.5)] relative overflow-hidden group">
          <div className="absolute inset-0 bg-neon-yellow/5 blur-3xl rounded-full pointer-events-none group-hover:bg-neon-yellow/10 transition-colors duration-500" />
          <p className="font-body text-slate-400 text-sm tracking-widest uppercase font-bold relative z-10">Resumo Final</p>
          <p className="font-display text-transparent bg-clip-text bg-gradient-to-r from-neon-yellow to-neon-red text-5xl drop-shadow-lg relative z-10">
            {formatPoints(resumo.totalPontos)} pts
          </p>
          <p className="font-body text-slate-300 text-base relative z-10 pt-2">
            {resumo.totalUnidades} {resumo.totalUnidades === 1 ? 'item' : 'itens'} · <span className="text-white font-bold">{formatCurrency(resumo.totalGasto)}</span> · {resumo.eficienciaMedia.toFixed(1)} pts/R$
          </p>
        </div>
      )}

      {/* Clear confirmation modal */}
      <Modal
        open={showClearModal}
        title="Limpar Carrinho"
        onClose={() => setShowClearModal(false)}
      >
        <p className="font-body text-slate-300 mb-8">
          Tem certeza que deseja remover todos os itens do carrinho?
        </p>
        <div className="flex gap-3 justify-end">
          <button
            onClick={() => setShowClearModal(false)}
            className="font-body font-bold text-sm px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all duration-300"
          >
            Cancelar
          </button>
          <button
            onClick={clearCarrinho}
            className="font-body font-bold text-sm px-6 py-3 rounded-full bg-neon-red text-white hover:bg-neon-redDark shadow-[0_0_15px_rgba(255,42,84,0.4)] transition-all duration-300"
          >
            Limpar tudo
          </button>
        </div>
      </Modal>
    </div>
  );
}
