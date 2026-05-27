import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  accent: 'red' | 'yellow' | 'green' | 'brown';
  sub?: string;
}

const accentMap = {
  red: { bar: 'bg-neon-red shadow-[0_0_10px_rgba(255,42,84,0.5)]', icon: 'text-neon-red drop-shadow-[0_0_8px_rgba(255,42,84,0.5)]', border: 'border-neon-red/30', bgGlow: 'bg-neon-red/5' },
  yellow: { bar: 'bg-neon-yellow shadow-[0_0_10px_rgba(255,215,0,0.5)]', icon: 'text-neon-yellow drop-shadow-[0_0_8px_rgba(255,215,0,0.5)]', border: 'border-neon-yellow/30', bgGlow: 'bg-neon-yellow/5' },
  green: { bar: 'bg-neon-green shadow-[0_0_10px_rgba(0,255,163,0.5)]', icon: 'text-neon-green drop-shadow-[0_0_8px_rgba(0,255,163,0.5)]', border: 'border-neon-green/30', bgGlow: 'bg-neon-green/5' },
  brown: { bar: 'bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]', icon: 'text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]', border: 'border-white/30', bgGlow: 'bg-white/5' },
};

export default function StatCard({ label, value, icon: Icon, accent, sub }: StatCardProps) {
  const { bar, icon: iconColor, bgGlow, border } = accentMap[accent];
  return (
    <div className={`glass-panel overflow-hidden flex flex-col relative border-t-0 border-x-0 border-b ${border}`}>
      <div className={`absolute inset-0 ${bgGlow} pointer-events-none opacity-50`}></div>
      <div className="p-4 flex-1 relative z-10">
        <div className={`w-8 h-8 flex items-center justify-center mb-2 ${iconColor}`}>
          <Icon size={24} strokeWidth={1.5} />
        </div>
        <p className="text-[10px] sm:text-xs font-body text-slate-400 uppercase tracking-widest font-bold mb-1">
          {label}
        </p>
        <p className="font-display text-2xl sm:text-3xl text-white leading-none break-all drop-shadow-md">
          {value}
        </p>
        {sub && (
          <p className="text-xs font-body text-slate-500 mt-1">{sub}</p>
        )}
      </div>
      <div className={`h-[2px] w-full ${bar}`} />
    </div>
  );
}
