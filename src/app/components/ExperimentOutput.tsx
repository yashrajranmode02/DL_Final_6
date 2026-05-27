import { useEffect, useRef } from 'react';
import { CheckCircle2, Loader2, Terminal } from 'lucide-react';
import { Progress } from './ui/progress';

interface ExperimentOutputProps {
  isRunning: boolean;
  logs: string[];
  progress: number;
  currentEpoch: number;
  totalEpochs: number;
}

export function ExperimentOutput({
  isRunning,
  logs,
  progress,
  currentEpoch,
  totalEpochs,
}: ExperimentOutputProps) {
  const logsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  if (!isRunning && logs.length === 0) {
    return null;
  }

  return (
    <div className="backdrop-blur-xl bg-gradient-to-br from-cyan-950/20 via-blue-950/20 to-purple-950/20 rounded-2xl p-8 border border-cyan-500/20 shadow-2xl shadow-cyan-500/10">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-400/30">
            <Terminal className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-cyan-300">Training Console</h3>
            <p className="text-xs text-cyan-400/60">Real-time experiment logs</p>
          </div>
        </div>
        {isRunning && (
          <div className="flex items-center gap-3 px-5 py-2.5 rounded-xl bg-blue-500/10 border border-blue-400/30 backdrop-blur-sm">
            <Loader2 className="w-5 h-5 animate-spin text-blue-400" />
            <span className="text-sm font-bold text-blue-300">Training Active...</span>
          </div>
        )}
        {!isRunning && logs.length > 0 && (
          <div className="flex items-center gap-3 px-5 py-2.5 rounded-xl bg-green-500/10 border border-green-400/30 backdrop-blur-sm">
            <CheckCircle2 className="w-5 h-5 text-green-400" />
            <span className="text-sm font-bold text-green-300">Training Complete</span>
          </div>
        )}
      </div>

      {isRunning && (
        <div className="mb-6 backdrop-blur-sm bg-cyan-950/30 rounded-xl p-4 border border-cyan-500/30">
          <div className="flex justify-between text-sm text-cyan-300 mb-3">
            <span className="font-semibold">Epoch {currentEpoch} / {totalEpochs}</span>
            <span className="font-bold text-cyan-400">{progress}%</span>
          </div>
          <Progress value={progress} className="h-3 bg-cyan-950/50 border border-cyan-500/30" />
        </div>
      )}

      <div className="relative backdrop-blur-sm bg-black/80 rounded-xl p-6 font-mono text-sm text-green-400 max-h-96 overflow-y-auto border border-cyan-500/20 shadow-inner">
        {logs.map((log, index) => (
          <div key={index} className="mb-1">
            {log}
          </div>
        ))}
        <div ref={logsEndRef} />
      </div>
    </div>
  );
}
