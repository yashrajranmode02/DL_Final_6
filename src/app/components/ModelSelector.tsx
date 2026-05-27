import { Switch } from './ui/switch';
import { Lock, Unlock } from 'lucide-react';

interface ModelSelectorProps {
  models: {
    name: string;
    frozen: boolean;
    trainableLayers: number;
    totalLayers: number;
  }[];
  onToggleFreeze: (modelName: string) => void;
}

export function ModelSelector({ models, onToggleFreeze }: ModelSelectorProps) {
  return (
    <div className="backdrop-blur-xl bg-gradient-to-br from-purple-950/20 via-pink-950/20 to-purple-950/20 rounded-2xl p-8 border border-purple-500/20 shadow-2xl shadow-purple-500/10">
      <h3 className="text-xl font-bold text-purple-300 mb-2 flex items-center gap-3">
        <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-400/30">
          🤖
        </span>
        Pretrained Neural Networks
      </h3>
      <p className="text-sm text-purple-300/60 mb-6 ml-13">Configure transfer learning and fine-tuning strategies</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {models.map((model) => (
          <div
            key={model.name}
            className="group relative backdrop-blur-sm bg-gradient-to-br from-purple-950/40 to-pink-950/40 rounded-xl p-5 border border-purple-500/30 hover:border-purple-400/60 transition-all duration-300 hover:scale-105 transform overflow-hidden"
          >
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity blur-xl"></div>

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-bold text-purple-200">{model.name}</h4>
                <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${
                  model.frozen
                    ? 'bg-gray-500/20 text-gray-400'
                    : 'bg-green-500/20 text-green-400'
                }`}>
                  {model.frozen ? (
                    <>
                      <Lock className="w-3 h-3" />
                      <span className="text-xs font-semibold">Frozen</span>
                    </>
                  ) : (
                    <>
                      <Unlock className="w-3 h-3" />
                      <span className="text-xs font-semibold">Active</span>
                    </>
                  )}
                </div>
              </div>

              <div className="mb-4">
                <div className="flex justify-between text-xs text-purple-300/80 mb-2">
                  <span>Trainable Layers</span>
                  <span className="font-bold">{model.trainableLayers}/{model.totalLayers}</span>
                </div>
                <div className="w-full bg-purple-950/50 rounded-full h-2.5 border border-purple-500/20 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-cyan-500 to-purple-500 h-full rounded-full transition-all duration-500 shadow-lg shadow-purple-500/50"
                    style={{ width: `${(model.trainableLayers / model.totalLayers) * 100}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-purple-500/20">
                <span className="text-sm text-purple-300/60 font-semibold">
                  Toggle Training
                </span>
                <Switch
                  checked={!model.frozen}
                  onCheckedChange={() => onToggleFreeze(model.name)}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
