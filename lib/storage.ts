import type { Item, Evento } from './types';
import { seedItens, seedEvento } from './seed';

const KEYS = {
  ITENS: 'gincana_2026_itens',
  CARRINHO: 'gincana_2026_carrinho',
  EVENTO: 'gincana_2026_evento',
} as const;

export function getItens(): Item[] {
  if (typeof window === 'undefined') return seedItens;
  const raw = localStorage.getItem(KEYS.ITENS);
  if (!raw) return seedItens;
  try {
    return JSON.parse(raw) as Item[];
  } catch {
    return seedItens;
  }
}

export function salvarItens(itens: Item[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEYS.ITENS, JSON.stringify(itens));
}

export function getCarrinho(): Record<string, number> {
  if (typeof window === 'undefined') return {};
  const raw = localStorage.getItem(KEYS.CARRINHO);
  if (!raw) return {};
  try {
    return JSON.parse(raw) as Record<string, number>;
  } catch {
    return {};
  }
}

export function salvarCarrinho(carrinho: Record<string, number>): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEYS.CARRINHO, JSON.stringify(carrinho));
}

export function getEvento(): Evento {
  if (typeof window === 'undefined') return seedEvento;
  const raw = localStorage.getItem(KEYS.EVENTO);
  if (!raw) return seedEvento;
  try {
    return JSON.parse(raw) as Evento;
  } catch {
    return seedEvento;
  }
}

export function salvarEvento(evento: Evento): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEYS.EVENTO, JSON.stringify(evento));
}

export function resetarParaSeed(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(KEYS.ITENS);
  localStorage.removeItem(KEYS.CARRINHO);
  localStorage.removeItem(KEYS.EVENTO);
}

export function exportarJSON(): string {
  return JSON.stringify(
    {
      evento: getEvento(),
      itens: getItens(),
      exportadoEm: new Date().toISOString(),
    },
    null,
    2
  );
}

export function importarJSON(json: string): { sucesso: boolean; erro?: string } {
  try {
    const data = JSON.parse(json) as { itens?: unknown[]; evento?: Evento };
    if (!Array.isArray(data.itens)) {
      return { sucesso: false, erro: "JSON inválido: 'itens' deve ser um array." };
    }
    for (const item of data.itens) {
      const it = item as Record<string, unknown>;
      if (
        !it.id ||
        !it.nome ||
        typeof it.pontos !== 'number' ||
        typeof it.precoMedio !== 'number'
      ) {
        return {
          sucesso: false,
          erro: `Item inválido: ${JSON.stringify(item).slice(0, 80)}`,
        };
      }
    }
    salvarItens(data.itens as Item[]);
    if (data.evento) salvarEvento(data.evento);
    return { sucesso: true };
  } catch (e) {
    return { sucesso: false, erro: e instanceof Error ? e.message : String(e) };
  }
}
