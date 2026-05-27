import { Switch } from './ui/switch';
import { BarChart3, TrendingUp } from 'lucide-react';

interface AugmentationToggleProps {
  augmentationEnabled: boolean;
  onToggle: (enabled: boolean) => void;
}

export function AugmentationToggle({ augmentationEnabled, onToggle }: AugmentationToggleProps) {
  return (
    <div className="backdrop-blur-xl bg-gradient-to-br from-pink-950/20 via-purple-950/20 to-pink-950/20 rounded-2xl p-6 border border-pink-500/20 shadow-2xl shadow-pink-500/10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-pink-300 mb-2 flex items-center gap-3">
            <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500/20 to-purple-500/20 border border-pink-400/30">
              ✨
            </span>
            Data Augmentation
          </h3>
          <p className="text-sm text-pink-300/60 ml-13">
            Compare CNN + DNN architecture performance with augmentation strategies
          </p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <span className="text-sm text-pink-400/80 font-semibold">Toggle Mode</span>
          <Switch
            checked={augmentationEnabled}
            onCheckedChange={onToggle}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className={`relative group p-6 rounded-2xl border-2 transition-all duration-300 backdrop-blur-sm overflow-hidden ${
          !augmentationEnabled
            ? 'border-cyan-500 bg-cyan-500/10 shadow-xl shadow-cyan-500/30'
            : 'border-pink-500/30 bg-pink-950/20 hover:border-pink-400/50'
        }`}>
          {!augmentationEnabled && (
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 blur-xl"></div>
          )}
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500/20 to-red-500/20 border border-orange-400/30">
                <BarChart3 className="w-5 h-5 text-orange-400" />
              </div>
              <div>
                <h4 className="font-bold text-cyan-200">3B - Baseline</h4>
                <p className="text-xs text-cyan-400/60">No Augmentation</p>
              </div>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center p-2 rounded-lg bg-cyan-950/30">
                <span className="text-cyan-400/80">Accuracy:</span>
                <span className="font-bold text-cyan-200">87.3%</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-cyan-950/30">
                <span className="text-cyan-400/80">Loss:</span>
                <span className="font-bold text-cyan-200">0.42</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-cyan-950/30">
                <span className="text-cyan-400/80">F1 Score:</span>
                <span className="font-bold text-cyan-200">0.86</span>
              </div>
            </div>
          </div>
        </div>

        <div className={`relative group p-6 rounded-2xl border-2 transition-all duration-300 backdrop-blur-sm overflow-hidden ${
          augmentationEnabled
            ? 'border-green-500 bg-green-500/10 shadow-xl shadow-green-500/30'
            : 'border-pink-500/30 bg-pink-950/20 hover:border-pink-400/50'
        }`}>
          {augmentationEnabled && (
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-cyan-500/10 blur-xl animate-pulse"></div>
          )}
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-green-500/20 to-cyan-500/20 border border-green-400/30">
                <TrendingUp className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <h4 className="font-bold text-green-200">3A - Enhanced</h4>
                <p className="text-xs text-green-400/60">With Augmentation</p>
              </div>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center p-2 rounded-lg bg-green-950/30">
                <span className="text-green-400/80">Accuracy:</span>
                <span className="font-bold text-green-200">95.2%</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-green-950/30">
                <span className="text-green-400/80">Loss:</span>
                <span className="font-bold text-green-200">0.18</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-green-950/30">
                <span className="text-green-400/80">F1 Score:</span>
                <span className="font-bold text-green-200">0.94</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
