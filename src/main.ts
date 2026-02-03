import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import { AppLayout } from './layouts'

import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

const app = createApp(App)
const pinia = createPinia()

app
  .component('AppLayout', AppLayout)
  .use(pinia)
  .use(PrimeVue, {
    theme: {
      preset: Aura,
    },
  })
  .use(router)

pinia.use(piniaPluginPersistedstate)

app.mount('#app')
