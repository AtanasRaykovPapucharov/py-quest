// Quasar CLI (Vite) configuration — https://quasar.dev/quasar-cli-vite/quasar-config-file
import { defineConfig } from '#q-app'

export default defineConfig(() => ({
  // gbh е първи: облачният запис от Game Book Hub се връща, преди играта да прочете localStorage
  boot: ['gbh', 'i18n'],
  css: ['app.scss'],
  // Material Icons come from a 16 KB subset with only the icons we use (src/css/app.scss,
  // regenerate with scripts/subset-icons.py) instead of the full 125 KB font from @quasar/extras
  extras: [],
  build: {
    target: { browser: ['es2022', 'firefox115', 'chrome115', 'safari16'], node: 'node22' },
    vueRouterMode: 'hash', // works from any folder / static host without server rewrites
    publicPath: './', // относителни пътища – работи и на собствения адрес, и под gamebookhub.com/pyquest/
    extendViteConf (viteConf) {
      // Lesson files become JSON.parse('…') modules — parsed much faster than object literals
      viteConf.json = { ...(viteConf.json || {}), stringify: true }
    },
    // <gbh-hub-link> е custom element от gamebookhub.com/embed/hub-link.js
    viteVuePluginOptions: {
      template: { compilerOptions: { isCustomElement: (tag) => tag.startsWith('gbh-') } }
    }
  },
  devServer: { open: false },
  framework: {
    config: {
      dark: true,
      brand: {
        primary: '#4b8bbe',
        secondary: '#ffd43b',
        accent: '#b388ff',
        positive: '#3ddc97',
        negative: '#ff5c7a',
        info: '#4fc3f7',
        warning: '#ffb74d',
        dark: '#121a2f',
        'dark-page': '#0b1020'
      },
      notify: { position: 'top', timeout: 2200 }
    },
    lang: 'bg',
    iconSet: 'material-icons',
    plugins: ['Notify', 'Dialog', 'LocalStorage', 'Loading']
  }
}))
