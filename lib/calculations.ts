import type { Item, Avaliacao, ResumoCompra } from './types';

export function pontosPorReal(pontos: number, preco: number): number {
  if (preco <= 0) return 0;
  return pontos / preco;
}

export function reaisPorPonto(pontos: number, preco: number): number {
  if (pontos <= 0) return 0;
  return preco / pontos;
}

export function avaliarItem(ptsPerReal: number): Avaliacao {
  if (ptsPerReal >= 100) return 'excelente';
  if (ptsPerReal >= 70) return 'muito-bom';
  if (ptsPerReal >= 45) return 'bom';
  if (ptsPerReal >= 35) return 'mediano';
  return 'evitar';
}

export function rankearItens(itens: Item[]): Item[] {
  return [...itens].sort(
    (a, b) => pontosPorReal(b.pontos, b.precoMedio) - pontosPorReal(a.pontos, a.precoMedio)
  );
}

export function calcularResumo(carrinho: Record<string, number>, itens: Item[]): ResumoCompra {
  let totalUnidades = 0;
  let totalPontos = 0;
  let totalGasto = 0;
  let itensComQtd = 0;

  for (const item of itens) {
    const qtd = carrinho[item.id] || 0;
    if (qtd > 0) {
      itensComQtd++;
      totalUnidades += qtd;
      totalPontos += item.pontos * qtd;
      totalGasto += item.precoMedio * qtd;
    }
  }

  const eficienciaMedia = totalGasto > 0 ? totalPontos / totalGasto : 0;
  return { totalItens: itensComQtd, totalUnidades, totalPontos, totalGasto, eficienciaMedia };
}

// Greedy: always buys 1 unit of the highest pts/R$ item you can still afford.
// This naturally buys many units of the best item first (e.g. 12× Molho for R$30 = 3600pts).
export function sugerirCarrinhoPorOrcamento(
  orcamento: number,
  itens: Item[]
): Record<string, number> {
  const ranked = rankearItens(itens);
  const cart: Record<string, number> = {};
  let remaining = orcamento;

  while (remaining > 0) {
    const best = ranked.find((item) => item.precoMedio <= remaining + 0.001);
    if (!best) break;
    cart[best.id] = (cart[best.id] || 0) + 1;
    remaining = Math.round((remaining - best.precoMedio) * 100) / 100;
  }

  return cart;
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
}

export function formatPoints(value: number): string {
  return new Intl.NumberFormat('pt-BR').format(Math.round(value));
}
