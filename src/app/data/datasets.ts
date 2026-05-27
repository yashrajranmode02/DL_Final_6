export const datasets: Record<string, any> = {
  butterflies: {
    id: 'butterflies',
    title: 'Butterfly Species',
    description: 'Terrestrial insect classification - colorful butterfly species',
    items: [
      { name: 'Monarch', color: 'from-orange-400/20 to-red-400/20', glow: 'shadow-orange-500/50' },
      { name: 'Swallowtail', color: 'from-yellow-400/20 to-green-400/20', glow: 'shadow-yellow-500/50' },
      { name: 'Morpho', color: 'from-blue-400/20 to-cyan-400/20', glow: 'shadow-blue-500/50' },
      { name: 'Admiral', color: 'from-purple-400/20 to-pink-400/20', glow: 'shadow-purple-500/50' },
      { name: 'Fritillary', color: 'from-red-400/20 to-pink-400/20', glow: 'shadow-red-500/50' },
      { name: 'Glasswing', color: 'from-teal-400/20 to-cyan-400/20', glow: 'shadow-teal-500/50' },
    ],
    stats: { totalSamples: 5200, classes: 6, split: '75/25', resolution: '224x224' }
  }
};

export const datasetIds = Object.keys(datasets);
