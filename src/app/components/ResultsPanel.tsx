import { Trophy, Clock, Database } from 'lucide-react';

interface ResultsPanelProps {
  bestModel: string;
  trainingTime: string;
  totalSamples: number;
  finalAccuracy: number;
  finalLoss: number;
}

export function ResultsPanel({
  bestModel,
  trainingTime,
  totalSamples,
  finalAccuracy,
  finalLoss,
}: ResultsPanelProps) {
  return (
    <div className="relative overflow-hidden backdrop-blur-xl bg-gradient-to-br from-green-950/30 via-cyan-950/30 to-green-950/30 rounded-3xl p-8 shadow-2xl border-2 border-green-500/40 shadow-green-500/20">
      {/* Animated glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-cyan-500/10 animate-pulse"></div>

      <div className="relative z-10">
        <div className="flex items-center gap-4 mb-8">
          <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500/20 to-cyan-500/20 border-2 border-green-400/40 shadow-lg shadow-green-500/50">
            <Trophy className="w-8 h-8 text-green-400" />
          </div>
          <div>
            <h3 className="text-3xl font-black bg-gradient-to-r from-green-300 to-cyan-400 bg-clip-text text-transparent">Experiment Results</h3>
            <p className="text-cyan-400/60 text-sm mt-1">Training completed successfully</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="backdrop-blur-sm bg-yellow-950/30 rounded-xl p-5 border border-yellow-500/30 hover:border-yellow-400/60 transition-all group">
            <div className="flex items-center gap-2 mb-3">
              <Trophy className="w-5 h-5 text-yellow-400 group-hover:scale-110 transition-transform" />
              <span className="text-xs text-yellow-400/80 font-semibold uppercase tracking-wide">Best Model</span>
            </div>
            <p className="text-2xl font-black text-yellow-300">{bestModel}</p>
          </div>

          <div className="backdrop-blur-sm bg-blue-950/30 rounded-xl p-5 border border-blue-500/30 hover:border-blue-400/60 transition-all group">
            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" />
              <span className="text-xs text-blue-400/80 font-semibold uppercase tracking-wide">Training Time</span>
            </div>
            <p className="text-2xl font-black text-blue-300">{trainingTime}</p>
          </div>

          <div className="backdrop-blur-sm bg-purple-950/30 rounded-xl p-5 border border-purple-500/30 hover:border-purple-400/60 transition-all group">
            <div className="flex items-center gap-2 mb-3">
              <Database className="w-5 h-5 text-purple-400 group-hover:scale-110 transition-transform" />
              <span className="text-xs text-purple-400/80 font-semibold uppercase tracking-wide">Total Samples</span>
            </div>
            <p className="text-2xl font-black text-purple-300">{totalSamples.toLocaleString()}</p>
          </div>

          <div className="backdrop-blur-sm bg-green-950/30 rounded-xl p-5 border border-green-500/30 hover:border-green-400/60 transition-all group">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-green-400 text-xl group-hover:scale-110 transition-transform">✓</span>
              <span className="text-xs text-green-400/80 font-semibold uppercase tracking-wide">Final Accuracy</span>
            </div>
            <p className="text-2xl font-black text-green-300">{(finalAccuracy * 100).toFixed(2)}%</p>
          </div>

          <div className="backdrop-blur-sm bg-cyan-950/30 rounded-xl p-5 border border-cyan-500/30 hover:border-cyan-400/60 transition-all group">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-cyan-400 text-xl group-hover:scale-110 transition-transform">~</span>
              <span className="text-xs text-cyan-400/80 font-semibold uppercase tracking-wide">Final Loss</span>
            </div>
            <p className="text-2xl font-black text-cyan-300">{finalLoss.toFixed(4)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
