import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const accuracyData = [
  { epoch: 1, ResNet50: 65, ResNet101: 62, MobileNetV2: 58, EfficientNetB0: 70, EfficientNetB4: 68, InceptionV3: 64 },
  { epoch: 5, ResNet50: 78, ResNet101: 76, MobileNetV2: 72, EfficientNetB0: 82, EfficientNetB4: 80, InceptionV3: 75 },
  { epoch: 10, ResNet50: 85, ResNet101: 84, MobileNetV2: 80, EfficientNetB0: 89, EfficientNetB4: 88, InceptionV3: 83 },
  { epoch: 15, ResNet50: 89, ResNet101: 88, MobileNetV2: 85, EfficientNetB0: 93, EfficientNetB4: 92, InceptionV3: 87 },
  { epoch: 20, ResNet50: 91, ResNet101: 90, MobileNetV2: 87, EfficientNetB0: 95, EfficientNetB4: 94, InceptionV3: 89 },
];

const lossData = [
  { epoch: 1, ResNet50: 1.2, ResNet101: 1.3, MobileNetV2: 1.5, EfficientNetB0: 1.0, EfficientNetB4: 1.1, InceptionV3: 1.25 },
  { epoch: 5, ResNet50: 0.8, ResNet101: 0.85, MobileNetV2: 0.95, EfficientNetB0: 0.65, EfficientNetB4: 0.7, InceptionV3: 0.82 },
  { epoch: 10, ResNet50: 0.5, ResNet101: 0.55, MobileNetV2: 0.65, EfficientNetB0: 0.4, EfficientNetB4: 0.45, InceptionV3: 0.58 },
  { epoch: 15, ResNet50: 0.35, ResNet101: 0.38, MobileNetV2: 0.48, EfficientNetB0: 0.25, EfficientNetB4: 0.28, InceptionV3: 0.42 },
  { epoch: 20, ResNet50: 0.25, ResNet101: 0.28, MobileNetV2: 0.38, EfficientNetB0: 0.18, EfficientNetB4: 0.2, InceptionV3: 0.32 },
];

const metricsComparisonData = [
  { metric: 'Precision', value: 0.94 },
  { metric: 'Recall', value: 0.92 },
  { metric: 'F1 Score', value: 0.93 },
  { metric: 'TPR', value: 0.92 },
  { metric: 'TNR', value: 0.96 },
];

export function AccuracyChart() {
  return (
    <div className="backdrop-blur-xl bg-gradient-to-br from-fuchsia-950/20 via-violet-950/20 to-rose-950/20 rounded-2xl p-8 border border-rose-500/20 shadow-2xl shadow-rose-500/10">
      <div className="mb-6">
        <h3 className="text-2xl font-bold bg-gradient-to-r from-fuchsia-300 to-violet-400 bg-clip-text text-transparent mb-2">Accuracy vs Epoch</h3>
        <p className="text-sm text-rose-300/60">Model performance improvement trajectory</p>
      </div>
      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={accuracyData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2b2b2b" />
          <XAxis dataKey="epoch" label={{ value: 'Epoch', position: 'insideBottom', offset: -5 }} />
          <YAxis label={{ value: 'Accuracy (%)', angle: -90, position: 'insideLeft' }} />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="EfficientNetB0" stroke="#ff4da6" strokeWidth={2} dot={{ r: 4 }} />
          <Line type="monotone" dataKey="EfficientNetB4" stroke="#7c3aed" strokeWidth={2} dot={{ r: 4 }} />
          <Line type="monotone" dataKey="ResNet50" stroke="#fb923c" strokeWidth={2} dot={{ r: 4 }} />
          <Line type="monotone" dataKey="ResNet101" stroke="#06b6d4" strokeWidth={2} dot={{ r: 4 }} />
          <Line type="monotone" dataKey="MobileNetV2" stroke="#f472b6" strokeWidth={2} dot={{ r: 4 }} />
          <Line type="monotone" dataKey="InceptionV3" stroke="#a78bfa" strokeWidth={2} dot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function LossChart() {
  return (
    <div className="backdrop-blur-xl bg-gradient-to-br from-rose-950/20 via-fuchsia-950/20 to-violet-950/20 rounded-2xl p-8 border border-purple-500/20 shadow-2xl shadow-purple-500/10">
      <div className="mb-6">
        <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-300 to-pink-400 bg-clip-text text-transparent mb-2">Loss vs Epoch</h3>
        <p className="text-sm text-purple-400/60">Training loss convergence analysis</p>
      </div>
      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={lossData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2b2b2b" />
          <XAxis dataKey="epoch" label={{ value: 'Epoch', position: 'insideBottom', offset: -5 }} />
          <YAxis label={{ value: 'Loss', angle: -90, position: 'insideLeft' }} />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="EfficientNetB0" stroke="#ff4da6" strokeWidth={2} dot={{ r: 4 }} />
          <Line type="monotone" dataKey="EfficientNetB4" stroke="#7c3aed" strokeWidth={2} dot={{ r: 4 }} />
          <Line type="monotone" dataKey="ResNet50" stroke="#fb923c" strokeWidth={2} dot={{ r: 4 }} />
          <Line type="monotone" dataKey="ResNet101" stroke="#06b6d4" strokeWidth={2} dot={{ r: 4 }} />
          <Line type="monotone" dataKey="MobileNetV2" stroke="#f472b6" strokeWidth={2} dot={{ r: 4 }} />
          <Line type="monotone" dataKey="InceptionV3" stroke="#a78bfa" strokeWidth={2} dot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function MetricsComparisonChart() {
  return (
    <div className="backdrop-blur-xl bg-gradient-to-br from-fuchsia-950/20 via-violet-950/20 to-rose-950/20 rounded-2xl p-8 border border-fuchsia-500/20 shadow-2xl shadow-fuchsia-500/10">
      <div className="mb-6">
        <h3 className="text-2xl font-bold bg-gradient-to-r from-fuchsia-300 to-violet-400 bg-clip-text text-transparent mb-2">Metrics Comparison</h3>
        <p className="text-sm text-rose-300/60">Multi-dimensional performance analysis</p>
      </div>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={metricsComparisonData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2b2b2b" />
          <XAxis dataKey="metric" />
          <YAxis domain={[0, 1]} />
          <Tooltip />
          <Bar dataKey="value" fill="url(#colorGradient)" radius={[8, 8, 0, 0]} />
          <defs>
            <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff4da6" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
          </defs>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ConfusionMatrix() {
  const matrix = [
    [340, 18, 12, 8, 6, 4],
    [11, 355, 16, 9, 5, 4],
    [9, 15, 360, 10, 4, 2],
    [7, 10, 11, 365, 6, 1],
    [5, 7, 6, 8, 372, 2],
    [4, 5, 4, 3, 5, 379],
  ];

  const labels = ['Monarch', 'Swallowtail', 'Morpho', 'Admiral', 'Fritillary', 'Glasswing'];

  return (
    <div className="backdrop-blur-xl bg-gradient-to-br from-pink-950/20 via-purple-950/20 to-pink-950/20 rounded-2xl p-8 border border-pink-500/20 shadow-2xl shadow-pink-500/10">
      <div className="mb-6">
        <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-300 to-purple-400 bg-clip-text text-transparent mb-2">Confusion Matrix</h3>
        <p className="text-sm text-pink-400/60">Error distribution heat map</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              <th className="p-2"></th>
              {labels.map((label, i) => (
                <th key={i} className="p-2 text-sm text-rose-300 font-semibold">{label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matrix.map((row, i) => (
              <tr key={i}>
                <td className="p-2 text-sm text-rose-300 font-semibold">{labels[i]}</td>
                {row.map((value, j) => (
                  <td
                    key={j}
                    className="p-2 text-center"
                    style={{
                      backgroundColor: i === j
                        ? `rgba(124, 58, 237, ${value / 400})`
                        : `rgba(239, 68, 68, ${value / 100})`,
                      color: i === j && value > 200 ? 'white' : 'black',
                    }}
                  >
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
