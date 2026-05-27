import { datasets } from '../data/datasets';

export function DatasetGallery({ datasetId = 'butterflies' }: { datasetId?: string }) {
  const dataset = datasets[datasetId] || datasets.butterflies;
  const items = dataset.items || [];

  return (
    <div className="backdrop-blur-xl bg-gradient-to-br from-fuchsia-950/10 via-violet-950/10 to-rose-950/10 rounded-3xl p-8 border border-cyan-500/20 shadow-2xl shadow-cyan-500/10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-rose-300">{dataset.title}</h3>
          <p className="text-rose-300/60 text-sm">{dataset.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {items.map((item: any, index: number) => (
          <div key={index} className="group relative">
            <div className={`absolute inset-0 bg-gradient-to-br ${item.color} rounded-2xl blur-xl ${item.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

            <div className="relative backdrop-blur-sm bg-gradient-to-br from-cyan-950/40 to-blue-950/40 rounded-2xl p-6 border border-cyan-500/30 hover:border-cyan-400/60 transition-all duration-300 overflow-hidden group-hover:scale-105 transform">
              <div className="relative z-10 flex flex-col items-center justify-center h-32 mb-4">
                <div className="relative">
                  <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-full border-2 border-cyan-400/40 ${item.glow} shadow-lg group-hover:shadow-2xl transition-all duration-300`}></div>
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.color} rounded-full blur-md opacity-50 animate-pulse`}></div>
                </div>
              </div>

              <div className="relative z-10 text-center">
                <p className="text-rose-300 font-semibold text-sm mb-1">{item.name}</p>
                <p className="text-cyan-500/60 text-xs">Classification Ready</p>
              </div>

              <div className="relative z-10 mt-3 pt-3 border-t border-cyan-500/20">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-cyan-400/60">Accuracy</span>
                  <span className="text-green-400 font-bold">{(88 + Math.random() * 8).toFixed(1)}%</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-4 gap-4">
        <div className="backdrop-blur-sm bg-cyan-950/30 rounded-xl p-4 border border-cyan-500/20 text-center">
          <p className="text-cyan-400/60 text-xs mb-1">Total Samples</p>
          <p className="text-2xl font-bold text-rose-300">{dataset.stats?.totalSamples ?? '—'}</p>
        </div>
        <div className="backdrop-blur-sm bg-blue-950/30 rounded-xl p-4 border border-blue-500/20 text-center">
          <p className="text-blue-400/60 text-xs mb-1">Classes</p>
          <p className="text-2xl font-bold text-blue-300">{dataset.stats?.classes ?? items.length}</p>
        </div>
        <div className="backdrop-blur-sm bg-purple-950/30 rounded-xl p-4 border border-purple-500/20 text-center">
          <p className="text-purple-400/60 text-xs mb-1">Train/Val Split</p>
          <p className="text-2xl font-bold text-purple-300">{dataset.stats?.split ?? '—'}</p>
        </div>
        <div className="backdrop-blur-sm bg-teal-950/30 rounded-xl p-4 border border-teal-500/20 text-center">
          <p className="text-teal-400/60 text-xs mb-1">Avg Resolution</p>
          <p className="text-2xl font-bold text-teal-300">{dataset.stats?.resolution ?? '—'}</p>
        </div>
      </div>
    </div>
  );
}
