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
  return <div className="h-16 bg-kraft-100 rounded-xl animate-pulse" />;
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
            <div key={i} className="h-28 bg-kraft-100 rounded-2xl animate-pulse" />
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h2 className="font-display text-3xl text-fogueira-dark">🧮 Calculadora</h2>

        {/* Action buttons */}
        <div className="flex gap-2 flex-wrap">
          {/* Budget suggestion */}
          <div className="relative">
            <button
              onClick={() => setBudgetOpen((o) => !o)}
              className="inline-flex items-center gap-2 bg-bandeira-yellow text-fogueira-dark font-body font-bold text-sm px-4 py-2 rounded-full shadow-chunky-sm hover:bg-bandeira-yellowDark hover:text-white hover:scale-105 active:scale-95 transition-all"
            >
              <Sparkles size={16} />
              Sugestão por orçamento
              <ChevronDown size={14} className={`transition-transform ${budgetOpen ? 'rotate-180' : ''}`} />
            </button>
            {budgetOpen && (
              <div className="absolute right-0 top-full mt-2 bg-kraft-50 border border-kraft-200 rounded-2xl shadow-xl z-30 overflow-hidden">
                {ORCAMENTOS.map((v) => (
                  <button
                    key={v}
                    onClick={() => aplicarSugestao(v)}
                    className="block w-full text-left px-5 py-3 font-body font-bold text-sm text-fogueira-dark hover:bg-bandeira-yellow/20 transition-colors whitespace-nowrap"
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
            className="inline-flex items-center gap-2 bg-kraft-200 text-fogueira-dark font-body font-bold text-sm px-4 py-2 rounded-full hover:bg-bandeira-red hover:text-white disabled:opacity-40 transition-colors"
            aria-label="Limpar carrinho"
          >
            <Trash2 size={16} />
            Limpar
          </button>
        </div>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sticky top-0 z-10 bg-kraft-50/90 backdrop-blur-sm py-2 -mx-4 px-4">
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
      <div className="space-y-2">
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
        <div className="bg-fogueira-dark rounded-2xl p-5 text-center space-y-1">
          <p className="font-body text-kraft-300 text-sm">Resumo final</p>
          <p className="font-display text-bandeira-yellow text-4xl">
            {formatPoints(resumo.totalPontos)} pts
          </p>
          <p className="font-body text-kraft-200 text-sm">
            {resumo.totalUnidades} {resumo.totalUnidades === 1 ? 'item' : 'itens'} · {formatCurrency(resumo.totalGasto)} · {resumo.eficienciaMedia.toFixed(1)} pts/R$
          </p>
        </div>
      )}

      {/* Clear confirmation modal */}
      <Modal
        open={showClearModal}
        title="Limpar Carrinho"
        onClose={() => setShowClearModal(false)}
      >
        <p className="font-body text-fogueira mb-6">
          Tem certeza que deseja remover todos os itens do carrinho?
        </p>
        <div className="flex gap-3 justify-end">
          <button
            onClick={() => setShowClearModal(false)}
            className="font-body font-bold text-sm px-5 py-2 rounded-full bg-kraft-200 text-fogueira-dark hover:bg-kraft-300 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={clearCarrinho}
            className="font-body font-bold text-sm px-5 py-2 rounded-full bg-bandeira-red text-white hover:bg-bandeira-redDark transition-colors"
          >
            Limpar tudo
          </button>
        </div>
      </Modal>
    </div>
  );
}
