const routes = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      { path: '', name: 'home', component: () => import('@/pages/HomePage.vue') },
      { path: 'world/:worldId', name: 'world', component: () => import('@/pages/WorldPage.vue') },
      { path: 'level/:worldId/:levelId', name: 'level', component: () => import('@/pages/LevelPage.vue') },
      { path: 'arena', name: 'arena', component: () => import('@/pages/ArenaPage.vue') },
      { path: 'bugs', name: 'bugs', component: () => import('@/pages/BugHuntPage.vue') },
      { path: 'daily', name: 'daily', component: () => import('@/pages/DailyPage.vue') },
      { path: 'playground', name: 'playground', component: () => import('@/pages/PlaygroundPage.vue') },
      { path: 'trophies', name: 'trophies', component: () => import('@/pages/TrophiesPage.vue') },
      { path: 'profile', name: 'profile', component: () => import('@/pages/ProfilePage.vue') }
    ]
  },
  { path: '/:catchAll(.*)*', redirect: '/' }
]

export default routes
