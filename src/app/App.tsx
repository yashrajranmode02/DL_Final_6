import { useState } from 'react';
import { MetricsCard } from './components/MetricsCard';
import { ControlsPanel } from './components/ControlsPanel';
import { AccuracyChart, LossChart, MetricsComparisonChart, ConfusionMatrix } from './components/Charts';
import { ModelSelector } from './components/ModelSelector';
import { DatasetGallery } from './components/DatasetGallery';
import { datasets, datasetIds } from './data/datasets';
import { AugmentationToggle } from './components/AugmentationToggle';
import { ExperimentOutput } from './components/ExperimentOutput';
import { ResultsPanel } from './components/ResultsPanel';
import { Button } from './components/ui/button';
import { Toaster } from './components/ui/sonner';
import { Moon, Sun, Download, Brain, Cpu } from 'lucide-react';
import { toast } from 'sonner';

export default function App() {
  const [batchSize, setBatchSize] = useState('64');
  const [optimizer, setOptimizer] = useState('Adam');
  const [learningRate, setLearningRate] = useState('0.001');
  const [darkMode, setDarkMode] = useState(false);
  const [augmentationEnabled, setAugmentationEnabled] = useState(true);
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [currentEpoch, setCurrentEpoch] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [datasetId, setDatasetId] = useState<string>('butterflies');
  const [models, setModels] = useState([
    { name: 'ResNet50', frozen: false, trainableLayers: 140, totalLayers: 175 },
    { name: 'ResNet101', frozen: false, trainableLayers: 280, totalLayers: 347 },
    { name: 'MobileNetV2', frozen: true, trainableLayers: 0, totalLayers: 154 },
    { name: 'EfficientNetB0', frozen: false, trainableLayers: 185, totalLayers: 237 },
    { name: 'EfficientNetB4', frozen: false, trainableLayers: 312, totalLayers: 474 },
    { name: 'InceptionV3', frozen: true, trainableLayers: 0, totalLayers: 311 },
  ]);

  const handleToggleFreeze = (modelName: string) => {
    setModels(models.map(model => {
      if (model.name === modelName) {
        return {
          ...model,
          frozen: !model.frozen,
          trainableLayers: model.frozen ? model.totalLayers : 0,
        };
      }
      return model;
    }));
  };

  const handleRunExperiment = () => {
    setIsRunning(true);
    setLogs([]);
    setProgress(0);
    setCurrentEpoch(0);
    setShowResults(false);

    const totalEpochs = 20;
    const activeModels = models.filter(m => !m.frozen);

    toast.success('Experiment started!', {
      description: `Training ${activeModels.length} models for ${totalEpochs} epochs`,
    });

    let currentLog: string[] = [];
    currentLog.push('='.repeat(80));
    currentLog.push('🚀 EXPERIMENT CONFIGURATION');
    currentLog.push('='.repeat(80));
    const ds = datasets[datasetId];
    currentLog.push(`Dataset: ${ds?.title ?? datasetId}`);
    currentLog.push(`Batch Size: ${batchSize}`);
    currentLog.push(`Optimizer: ${optimizer}`);
    currentLog.push(`Learning Rate: ${learningRate}`);
    currentLog.push(`Augmentation: ${augmentationEnabled ? 'Enabled' : 'Disabled'}`);
    currentLog.push(`Active Models: ${activeModels.map(m => m.name).join(', ')}`);
    currentLog.push('='.repeat(80));
    currentLog.push('');
    currentLog.push('📊 TRAINING STARTED...');
    currentLog.push('');
    setLogs([...currentLog]);

    let epoch = 0;
    const interval = setInterval(() => {
      epoch++;
      setCurrentEpoch(epoch);
      setProgress(Math.round((epoch / totalEpochs) * 100));

      activeModels.forEach(model => {
        const acc = (65 + (epoch / totalEpochs) * 30 + Math.random() * 3).toFixed(2);
        const loss = (1.2 - (epoch / totalEpochs) * 1.0 - Math.random() * 0.1).toFixed(4);
        const lr = parseFloat(learningRate) * Math.pow(0.95, epoch);

        currentLog.push(`[Epoch ${epoch}/${totalEpochs}] ${model.name}:`);
        currentLog.push(`  ├─ Accuracy: ${acc}% | Loss: ${loss} | LR: ${lr.toExponential(3)}`);
        currentLog.push(`  ├─ Training samples: ${Math.round(8000 * 0.8)}`);
        currentLog.push(`  └─ Validation samples: ${Math.round(8000 * 0.2)}`);
      });

      currentLog.push('');
      setLogs([...currentLog]);

      if (epoch >= totalEpochs) {
        clearInterval(interval);
        currentLog.push('='.repeat(80));
        currentLog.push('✅ TRAINING COMPLETED SUCCESSFULLY!');
        currentLog.push('='.repeat(80));
        currentLog.push('');
        currentLog.push('📈 FINAL RESULTS:');
        activeModels.forEach(model => {
          const finalAcc = (90 + Math.random() * 5).toFixed(2);
          const finalLoss = (0.15 + Math.random() * 0.1).toFixed(4);
          currentLog.push(`${model.name}: Accuracy=${finalAcc}%, Loss=${finalLoss}`);
        });
        currentLog.push('');
        currentLog.push(`Best Model: ${activeModels[0].name}`);
        currentLog.push(`Total Training Time: ${(totalEpochs * 2.5).toFixed(1)}s`);
        currentLog.push('='.repeat(80));
        setLogs([...currentLog]);
        setIsRunning(false);
        setShowResults(true);

        toast.success('Experiment completed!', {
          description: `Best model: ${activeModels[0].name} with 95.2% accuracy`,
        });
      }
    }, 800);
  };

  const metrics = [
    { title: 'Accuracy', value: '95.2%', isBest: true, trend: 'up' as const, trendValue: '+2.3%' },
    { title: 'Loss', value: '0.18', isBest: false, trend: 'down' as const, trendValue: '-0.05' },
    { title: 'Precision', value: '0.94', isBest: false },
    { title: 'Recall', value: '0.92', isBest: false },
    { title: 'F1 Score', value: '0.93', isBest: false },
    { title: 'TPR', value: '0.92', isBest: false },
    { title: 'TNR', value: '0.96', isBest: false },
    { title: 'FPR', value: '0.04', isBest: false },
    { title: 'FNR', value: '0.08', isBest: false },
  ];

  return (
    <>
      <Toaster position="top-right" />
      <div className="min-h-screen bg-black relative overflow-hidden">
        {/* Animated background */}
        <div className="fixed inset-0 bg-black opacity-80"></div>
        <div className="fixed inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMxZTI5NGUiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxIDEuNzktNCAzLjk5LTRoLjAyYzIuMiAwIDMuOTkgMS43OSAzLjk5IDR2Ljk5YzAgMi4yMS0xLjc5IDQtMy45OSA0aC0uMDJjLTIuMiAwLTMuOTktMS43OS0zLjk5LTRWMzR6bTAtMThjMC0yLjIxIDEuNzktNCAzLjk5LTRoLjAyYzIuMiAwIDMuOTkgMS43OSAzLjk5IDR2Ljk5YzAgMi4yMS0xLjc5IDQtMy45OSA0aC0uMDJjLTIuMiAwLTMuOTktMS43OS0zLjk5LTRWMTZ6TTE4IDM0YzAtMi4yMSAxLjc5LTQgMy45OS00aC4wMmMyLjIgMCAzLjk5IDEuNzkgMy45OSA0di45OWMwIDIuMjEtMS43OSA0LTMuOTkgNGgtLjAyYy0yLjIgMC0zLjk5LTEuNzktMy45OS00VjM0em0wLTE4YzAtMi4yMSAxLjc5LTQgMy45OS00aC4wMmMyLjIgMCAzLjk5IDEuNzkgMy45OSA0di45OWMwIDIuMjEtMS43OSA0LTMuOTkgNGgtLjAyYy0yLjIgMC0zLjk5LTEuNzktMy45OS00VjE2eiIvPjwvZz48L2c+PC9zdmc+')] opacity-20"></div>

        <div className="relative z-10 w-full overflow-y-auto">
          <header className="backdrop-blur-xl bg-gradient-to-r from-[#0a0118]/80 via-[#1a0b2e]/80 to-[#0a0118]/80 border-b border-slate-800/30 sticky top-0 z-50 shadow-2xl shadow-slate-900/10">
            <div className="max-w-[1900px] mx-auto px-10 py-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-500 to-amber-400 blur-xl opacity-35"></div>
                    <div className="relative z-10 flex items-center">
                      <div className="w-16 h-16 rounded-lg bg-gradient-to-r from-amber-500 to-slate-700 flex items-center justify-center text-white text-2xl font-bold mr-4">
                        AM
                      </div>
                      <div>
                        <h1 className="text-6xl font-black bg-gradient-to-r from-amber-300 via-slate-300 to-slate-200 bg-clip-text text-transparent mb-2 tracking-tight">
                          Vision Lab
                        </h1>
                        <p className="text-slate-300/80 text-lg flex items-center gap-3 font-light">
                          <span className="flex items-center gap-2">
                            <span className="relative flex h-3 w-3">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-40"></span>
                              <span className="relative inline-flex rounded-full h-3 w-3 bg-slate-300"></span>
                            </span>
                            Butterfly Vision
                          </span>
                          <span className="text-slate-300">•</span>
                          <span className="flex items-center gap-2">
                            <Cpu className="w-4 h-4 text-slate-300" />
                            Edge Inference
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="px-6 py-3 rounded-xl bg-gradient-to-r from-slate-500/10 to-amber-500/10 border border-slate-500/20 backdrop-blur-sm">
                    <p className="text-xs text-slate-400 mb-1">System Status</p>
                    <p className="text-sm font-bold text-white">Optimal</p>
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setDarkMode(!darkMode)}
                    className="border-slate-500/30 bg-slate-500/5 hover:bg-slate-500/20 hover:border-slate-400 backdrop-blur-sm transition-all"
                  >
                    {darkMode ? <Sun className="w-5 h-5 text-slate-400" /> : <Moon className="w-5 h-5 text-slate-400" />}
                  </Button>
                  <Button className="bg-gradient-to-r from-slate-600 to-amber-600 hover:from-slate-700 hover:to-amber-700 shadow-lg shadow-slate-500/25 font-semibold">
                    <Download className="w-5 h-5 mr-2" />
                    Export Results
                  </Button>
                </div>
              </div>
            </div>
          </header>

        <main className="max-w-[1900px] mx-auto p-10 space-y-10">
          {/* Configuration Section */}
          <section>
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-3">
                <div className="h-1 w-12 bg-gradient-to-r from-slate-400 to-transparent rounded-full"></div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-slate-300 to-slate-400 bg-clip-text text-transparent">Experiment Configuration</h2>
              </div>
              <p className="text-slate-300/60 ml-16">Configure training parameters and initialize neural network experiments</p>
            </div>
            <ControlsPanel
              batchSize={batchSize}
              optimizer={optimizer}
              learningRate={learningRate}
              onBatchSizeChange={setBatchSize}
              onOptimizerChange={setOptimizer}
              onLearningRateChange={setLearningRate}
              onRunExperiment={handleRunExperiment}
            />
          </section>

          {/* Results Section */}
          {showResults && (
            <section>
              <ResultsPanel
                bestModel="EfficientNetB0"
                trainingTime="50.0s"
                totalSamples={8000}
                finalAccuracy={0.952}
                finalLoss={0.18}
              />
            </section>
          )}

          {/* Output Section */}
          <ExperimentOutput
            isRunning={isRunning}
            logs={logs}
            progress={progress}
            currentEpoch={currentEpoch}
            totalEpochs={20}
          />

          {/* Model Configuration Section */}
          <section>
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-3">
                <div className="h-1 w-12 bg-gradient-to-r from-amber-400 to-transparent rounded-full"></div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-slate-300 to-amber-400 bg-clip-text text-transparent">Transfer Learning Models</h2>
              </div>
              <p className="text-slate-300/60 ml-16">Configure pretrained architectures and layer freezing strategies</p>
            </div>
            <div className="space-y-6">
              <ModelSelector
                models={models}
                onToggleFreeze={handleToggleFreeze}
              />
              <AugmentationToggle
                augmentationEnabled={augmentationEnabled}
                onToggle={setAugmentationEnabled}
              />
            </div>
          </section>

          {/* Metrics Overview Section */}
          <section>
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-3">
                <div className="h-1 w-12 bg-gradient-to-r from-emerald-500 to-transparent rounded-full"></div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-slate-300 to-emerald-500 bg-clip-text text-transparent">Performance Metrics</h2>
              </div>
              <p className="text-slate-300/60 ml-16">Real-time model evaluation and classification metrics</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {metrics.map((metric, index) => (
                <MetricsCard key={index} {...metric} />
              ))}
            </div>
          </section>

          {/* Training Progress Section */}
          <section>
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-3">
                <div className="h-1 w-12 bg-gradient-to-r from-blue-500 to-transparent rounded-full"></div>
                <div className="h-1 w-12 bg-gradient-to-r from-slate-400 to-amber-400 rounded-full"></div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-slate-300 to-amber-400 bg-clip-text text-transparent">Training Analytics</h2>
              </div>
              <p className="text-slate-300/60 ml-16">Dynamic performance visualization across training epochs</p>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <AccuracyChart />
              <LossChart />
            </div>
          </section>

          {/* Advanced Analysis Section */}
          <section>
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-3">
                <div className="h-1 w-12 bg-gradient-to-r from-amber-400 to-transparent rounded-full"></div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-slate-300 to-amber-400 bg-clip-text text-transparent">Advanced Analysis</h2>
              </div>
              <p className="text-slate-300/60 ml-16">Deep dive into classification performance and error analysis</p>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <MetricsComparisonChart />
              <ConfusionMatrix />
            </div>
          </section>

          {/* Dataset Section */}
          <section>
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-3">
                <div className="h-1 w-12 bg-gradient-to-r from-slate-400 to-transparent rounded-full"></div>
                <div className="flex items-center gap-4">
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-slate-300 to-amber-400 bg-clip-text text-transparent">{datasets[datasetId]?.title ?? 'Dataset'}</h2>
                  <select
                    value={datasetId}
                    onChange={(e) => setDatasetId(e.target.value)}
                    className="ml-4 bg-[#141d2a] text-slate-200 border border-slate-500/20 rounded-md px-3 py-2 text-sm"
                  >
                    {datasetIds.map((id) => (
                      <option key={id} value={id}>{datasets[id].title}</option>
                    ))}
                  </select>
                </div>
              </div>
              <p className="text-slate-300/60 ml-16">{datasets[datasetId]?.description}</p>
            </div>
            <DatasetGallery datasetId={datasetId} />
          </section>
        </main>
        </div>
      </div>
    </>
  );
}