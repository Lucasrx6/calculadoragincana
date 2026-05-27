import type { Avaliacao } from '@/lib/types';

interface BadgeAvaliacaoProps {
  avaliacao: Avaliacao;
  size?: 'sm' | 'md';
}

const config: Record<Avaliacao, { classes: string; label: string }> = {
  excelente: {
    classes: 'bg-neon-green/20 text-neon-green border border-neon-green/50 shadow-[0_0_10px_rgba(0,255,163,0.3)]',
    label: '⭐ EXCELENTE',
  },
  'muito-bom': {
    classes: 'bg-neon-yellow/20 text-neon-yellow border border-neon-yellow/50 shadow-[0_0_10px_rgba(255,215,0,0.3)]',
    label: '👍 Muito bom',
  },
  bom: {
    classes: 'bg-white/10 text-white border border-white/20',
    label: '✓ Bom',
  },
  mediano: {
    classes: 'bg-white/5 text-slate-300 border border-white/10',
    label: '~ Mediano',
  },
  evitar: {
    classes: 'bg-neon-red/20 text-neon-red border border-neon-red/50 shadow-[0_0_10px_rgba(255,42,84,0.3)]',
    label: '✗ Evite',
  },
};

export default function BadgeAvaliacao({ avaliacao, size = 'md' }: BadgeAvaliacaoProps) {
  const { classes, label } = config[avaliacao];
  const sizeClasses = size === 'sm' ? 'text-[10px] px-2 py-0.5' : 'text-xs px-3 py-1';
  return (
    <span className={`inline-flex items-center rounded-full font-body font-bold uppercase tracking-wide backdrop-blur-sm ${sizeClasses} ${classes}`}>
      {label}
    </span>
  );
}
