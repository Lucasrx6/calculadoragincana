export type Categoria = 'alimento' | 'bebida' | 'condimento' | 'descartavel';

export type Avaliacao = 'excelente' | 'muito-bom' | 'bom' | 'mediano' | 'evitar';

export interface Item {
  id: string;
  nome: string;
  quantidade: string;
  categoria: Categoria;
  pontos: number;
  precoMedio: number;
  icone: string;
}

export interface Evento {
  nome: string;
  escola: string;
  ano: number;
  versaoDados: string;
}

export interface SeedData {
  evento: Evento;
  itens: Item[];
}

export interface ResumoCompra {
  totalItens: number;
  totalUnidades: number;
  totalPontos: number;
  totalGasto: number;
  eficienciaMedia: number;
}
