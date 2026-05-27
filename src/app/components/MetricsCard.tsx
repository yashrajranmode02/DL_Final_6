import { TrendingUp, TrendingDown } from 'lucide-react';

interface MetricsCardProps {
  title: string;
  value: string | number;
  isBest?: boolean;
  trend?: 'up' | 'down';
  trendValue?: string;
}

export function MetricsCard({ title, value, isBest, trend, trendValue }: MetricsCardProps) {
  return (
    <div className={`relative group backdrop-blur-xl bg-gradient-to-br from-cyan-950/30 via-blue-950/30 to-purple-950/30 rounded-2xl p-6 border ${
      isBest
        ? 'border-cyan-400/60 shadow-2xl shadow-cyan-500/30'
        : 'border-cyan-500/20 hover:border-cyan-400/40'
    } transition-all duration-300 overflow-hidden`}>
      {/* Glow effect */}
      <div className={`absolute inset-0 bg-gradient-to-br ${
        isBest ? 'from-cyan-500/10 to-purple-500/10' : 'from-cyan-500/5 to-purple-500/5'
      } opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>

      {isBest && (
        <>
          <div className="absolute -top-2 -right-2 bg-gradient-to-r from-cyan-500 to-green-500 text-white text-xs px-4 py-1.5 rounded-full font-bold shadow-lg shadow-cyan-500/50 animate-pulse z-10">
            ✨ BEST
          </div>
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-green-500/20 blur-2xl opacity-50 animate-pulse"></div>
        </>
      )}

      <div className="flex flex-col relative z-10">
        <span className="text-cyan-400/80 text-sm mb-3 font-semibold uppercase tracking-wider">{title}</span>
        <div className="flex items-end justify-between">
          <span className="text-4xl font-black bg-gradient-to-br from-cyan-300 to-blue-400 bg-clip-text text-transparent">{value}</span>
          {trend && (
            <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${
              trend === 'up'
                ? 'text-green-400 bg-green-500/10'
                : 'text-red-400 bg-red-500/10'
            }`}>
              {trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              <span className="text-sm font-bold">{trendValue}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
