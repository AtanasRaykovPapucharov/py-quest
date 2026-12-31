// Interactive labs: each is a small Vue component in its own chunk, loaded only when it scrolls near.
// `at` is the lesson (world/level) where the lab appears inside the theory.
export const LAB_META = {
  'logic-gates': { emoji: '🔌', at: 'logic/gates', kind: '2d' },
  bits: { emoji: '💡', at: 'logic/bits', kind: '2d' },
  adder: { emoji: '➕', at: 'logic/adder', kind: '2d' },
  sorting: { emoji: '📶', at: 'python/sorting', kind: '2d' },
  hanoi: { emoji: '🗼', at: 'math/recursion', kind: 'drag' },
  tangent: { emoji: '📐', at: 'math/derivatives', kind: 'drag' },
  riemann: { emoji: '🧱', at: 'math/integrals', kind: '2d' },
  galton: { emoji: '🎳', at: 'math/probability', kind: '2d' },
  descent3d: { emoji: '⛰️', at: 'math/optimization', kind: '3d' },
  matrix2d: { emoji: '🔷', at: 'math/linalg', kind: 'drag' },
  projectile: { emoji: '🎯', at: 'physics/kinematics', kind: 'drag' },
  lorenz3d: { emoji: '🦋', at: 'physics/chaos', kind: '3d' },
  fourier: { emoji: '🌀', at: 'physics/fourier', kind: '2d' },
  orbit: { emoji: '🪐', at: 'physics/orbit', kind: 'drag' },
  regression: { emoji: '📈', at: 'data/regression', kind: 'drag' },
  kmeans: { emoji: '🫧', at: 'data/kmeans', kind: '2d' },
  knn: { emoji: '🧭', at: 'ai/knn', kind: 'drag' },
  'nn-train': { emoji: '🕸️', at: 'ai/xor-network', kind: '2d' }
}

export const LAB_LOADERS = {
  'logic-gates': () => import('./LogicGatesLab.vue'),
  bits: () => import('./BitsLab.vue'),
  adder: () => import('./AdderLab.vue'),
  sorting: () => import('./SortingLab.vue'),
  hanoi: () => import('./HanoiLab.vue'),
  tangent: () => import('./TangentLab.vue'),
  riemann: () => import('./RiemannLab.vue'),
  galton: () => import('./GaltonLab.vue'),
  descent3d: () => import('./Descent3dLab.vue'),
  matrix2d: () => import('./MatrixLab.vue'),
  projectile: () => import('./ProjectileLab.vue'),
  lorenz3d: () => import('./Lorenz3dLab.vue'),
  fourier: () => import('./FourierLab.vue'),
  orbit: () => import('./OrbitLab.vue'),
  regression: () => import('./RegressionLab.vue'),
  kmeans: () => import('./KmeansLab.vue'),
  knn: () => import('./KnnLab.vue'),
  'nn-train': () => import('./NnTrainLab.vue')
}

/** Lab names shown in a lesson (world/level). */
export function labsFor (worldId, levelId) {
  const key = `${worldId}/${levelId}`
  return Object.keys(LAB_META).filter((n) => LAB_META[n].at === key)
}
