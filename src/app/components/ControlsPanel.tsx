import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Button } from './ui/button';
import { Play } from 'lucide-react';

interface ControlsPanelProps {
  batchSize: string;
  optimizer: string;
  learningRate: string;
  onBatchSizeChange: (value: string) => void;
  onOptimizerChange: (value: string) => void;
  onLearningRateChange: (value: string) => void;
  onRunExperiment: () => void;
}

export function ControlsPanel({
  batchSize,
  optimizer,
  learningRate,
  onBatchSizeChange,
  onOptimizerChange,
  onLearningRateChange,
  onRunExperiment,
}: ControlsPanelProps) {
  return (
    <div className="backdrop-blur-xl bg-gradient-to-br from-cyan-950/20 via-blue-950/20 to-purple-950/20 rounded-2xl p-8 border border-cyan-500/20 shadow-2xl shadow-cyan-500/10">
      <div className="flex flex-wrap items-end gap-6">
        <div className="flex-1 min-w-[200px]">
          <label className="text-sm text-cyan-400/80 mb-2 block font-semibold flex items-center gap-2">
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
            Dataset
          </label>
          <div className="px-6 py-3 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-xl border border-cyan-500/30 backdrop-blur-sm">
            <span className="text-sm font-bold text-cyan-300">� Butterfly Classification (6 Species)</span>
          </div>
        </div>

        <div className="flex-1 min-w-[150px]">
          <label className="text-sm text-cyan-400/80 mb-2 block font-semibold">Batch Size</label>
          <Select value={batchSize} onValueChange={onBatchSizeChange}>
            <SelectTrigger className="bg-cyan-950/30 border-cyan-500/30 text-cyan-300 hover:border-cyan-400/60">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="32">32</SelectItem>
              <SelectItem value="64">64</SelectItem>
              <SelectItem value="128">128</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex-1 min-w-[150px]">
          <label className="text-sm text-cyan-400/80 mb-2 block font-semibold">Optimizer</label>
          <Select value={optimizer} onValueChange={onOptimizerChange}>
            <SelectTrigger className="bg-cyan-950/30 border-cyan-500/30 text-cyan-300 hover:border-cyan-400/60">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="SGD">SGD</SelectItem>
              <SelectItem value="Adam">Adam</SelectItem>
              <SelectItem value="RMSProp">RMSProp</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex-1 min-w-[150px]">
          <label className="text-sm text-cyan-400/80 mb-2 block font-semibold">Learning Rate</label>
          <Select value={learningRate} onValueChange={onLearningRateChange}>
            <SelectTrigger className="bg-cyan-950/30 border-cyan-500/30 text-cyan-300 hover:border-cyan-400/60">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="0.1">0.1</SelectItem>
              <SelectItem value="0.01">0.01</SelectItem>
              <SelectItem value="0.001">0.001</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button
          onClick={onRunExperiment}
          className="relative overflow-hidden bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 shadow-lg shadow-purple-500/50 font-bold group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity blur-xl"></div>
          <Play className="w-5 h-5 mr-2 relative z-10" />
          <span className="relative z-10">Run Experiment</span>
        </Button>
      </div>
    </div>
  );
}
