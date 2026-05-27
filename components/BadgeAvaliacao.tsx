import type { Avaliacao } from '@/lib/types';

interface BadgeAvaliacaoProps {
  avaliacao: Avaliacao;
  size?: 'sm' | 'md';
}

const config: Record<Avaliacao, { classes: string; label: string }> = {
  excelente: {
    classes: 'bg-bandeira-green text-white',
    label: '⭐ EXCELENTE',
  },
  'muito-bom': {
    classes: 'bg-bandeira-yellow text-fogueira-dark',
    label: '👍 Muito bom',
  },
  bom: {
    classes: 'bg-kraft-300 text-fogueira-dark',
    label: '✓ Bom',
  },
  mediano: {
    classes: 'bg-kraft-200 text-fogueira',
    label: '~ Mediano',
  },
  evitar: {
    classes: 'bg-bandeira-red text-white',
    label: '✗ Evite',
  },
};

export default function BadgeAvaliacao({ avaliacao, size = 'md' }: BadgeAvaliacaoProps) {
  const { classes, label } = config[avaliacao];
  const sizeClasses = size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-xs px-3 py-1';
  return (
    <span className={`inline-flex items-center rounded-full font-body font-bold uppercase tracking-wide ${sizeClasses} ${classes}`}>
      {label}
    </span>
  );
}
