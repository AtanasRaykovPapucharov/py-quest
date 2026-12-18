// Quasar CLI (Vite) configuration — https://quasar.dev/quasar-cli-vite/quasar-config-file
import { defineConfig } from '#q-app'

export default defineConfig(() => ({
  boot: ['i18n'],
  css: ['app.scss'],
  extras: ['material-icons', 'material-symbols-rounded'],
  build: {
    target: { browser: ['es2022', 'firefox115', 'chrome115', 'safari16'], node: 'node22' },
    vueRouterMode: 'hash', // works from any folder / static host without server rewrites
    publicPath: './'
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
    plugins: ['Notify', 'Dialog', 'LocalStorage']
  }
}))
