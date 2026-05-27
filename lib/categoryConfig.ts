import type { Categoria } from './types';

export interface CategoryStyle {
  bgClass: string;
  textClass: string;
  borderClass: string;
  label: string;
  dotColor: string;
}

export const categoryConfig: Record<Categoria, CategoryStyle> = {
  alimento: {
    bgClass: 'bg-bandeira-yellow',
    textClass: 'text-fogueira-dark',
    borderClass: 'border-bandeira-yellow',
    label: 'Alimentos',
    dotColor: '#FCBF49',
  },
  bebida: {
    bgClass: 'bg-bandeira-red',
    textClass: 'text-white',
    borderClass: 'border-bandeira-red',
    label: 'Bebidas',
    dotColor: '#D62828',
  },
  condimento: {
    bgClass: 'bg-bandeira-yellowDark',
    textClass: 'text-white',
    borderClass: 'border-bandeira-yellowDark',
    label: 'Condimentos',
    dotColor: '#F77F00',
  },
  descartavel: {
    bgClass: 'bg-bandeira-green',
    textClass: 'text-white',
    borderClass: 'border-bandeira-green',
    label: 'Descartáveis',
    dotColor: '#2A9D8F',
  },
};
