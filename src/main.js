// import { createApp } from 'vue'
// import App from './App.vue'
// import router from './router.js'

// createApp(App).use(router).mount('#app')


import { createApp } from 'vue'
import App from './App.vue'
import router from './router.js'

// Import Quasar
import { Quasar, Notify, Loading } from 'quasar'

// Quasar CSS
import 'quasar/dist/quasar.css'

// Optional: icon set
import '@quasar/extras/material-icons/material-icons.css'

const app = createApp(App)

app.use(router)

app.use(Quasar, {
  plugins: {
    Notify,
    Loading
  }
})

app.mount('#app')
