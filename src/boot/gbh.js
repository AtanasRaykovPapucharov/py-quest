// Game Book Hub: прогрес и резултати в профила на играча.
// Когато играта е отворена от хъба (gamebookhub.com) с вход, записът ѝ (pyquest-save-v1 в localStorage)
// се пази и в облака и се връща на всяко устройство, а нивото, рангът, мисиите и трофеите
// се виждат в хъба → Профил → Прогрес.
// Без вход или при директно отваряне всичко работи както досега – само в браузъра.
// Този boot файл трябва да е ПЪРВИ в quasar.config.js, преди играта да прочете записа си.
import { gbh } from '../gbh.js'
import { connectHub } from '../hub.js'

const GBH_API = 'https://cnuswftyjhnbghkxkqup.supabase.co/functions/v1/gbh-api'

export default async ({ router, store }) => {
  try {
    await gbh.init({ book: 'pyquest', apiUrl: GBH_API })
    // езикът (pyquest-locale) остава на устройството
    await gbh.syncStorage({ prefix: ['pyquest-save'] })
  } catch (e) {
    // мрежа/хъб недостъпни – играта продължава локално
    console.warn('[gbh]', e)
  }

  // ниво, мисии и трофеи към профила в хъба – след като играта е тръгнала
  router?.isReady().then(() => {
    try {
      connectHub({ store, gbh })
    } catch (e) {
      console.warn('[gbh]', e)
    }
  })
}
