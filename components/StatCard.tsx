import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  accent: 'red' | 'yellow' | 'green' | 'brown';
  sub?: string;
}

const accentMap = {
  red: { bar: 'bg-bandeira-red', icon: 'text-bandeira-red', border: 'border-bandeira-red' },
  yellow: { bar: 'bg-bandeira-yellow', icon: 'text-bandeira-yellowDark', border: 'border-bandeira-yellow' },
  green: { bar: 'bg-bandeira-green', icon: 'text-bandeira-green', border: 'border-bandeira-green' },
  brown: { bar: 'bg-fogueira', icon: 'text-fogueira', border: 'border-fogueira' },
};

export default function StatCard({ label, value, icon: Icon, accent, sub }: StatCardProps) {
  const { bar, icon: iconColor } = accentMap[accent];
  return (
    <div className="bg-kraft-100 rounded-2xl shadow-chunky-sm overflow-hidden flex flex-col">
      <div className="p-4 flex-1">
        <div className={`w-8 h-8 flex items-center justify-center mb-2 ${iconColor}`}>
          <Icon size={22} strokeWidth={2} />
        </div>
        <p className="text-xs font-body text-fogueira/70 uppercase tracking-wide font-semibold mb-1">
          {label}
        </p>
        <p className="font-display text-3xl text-fogueira-dark leading-none break-all">
          {value}
        </p>
        {sub && (
          <p className="text-xs font-body text-fogueira/60 mt-1">{sub}</p>
        )}
      </div>
      <div className={`h-1.5 w-full ${bar}`} />
    </div>
  );
}
