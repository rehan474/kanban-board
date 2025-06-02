import { createApp } from 'vue'
import App from './App.vue'
import './assets/css/main.css'
import './assets/css/layout.css'
import { createPinia } from 'pinia'


import { library } from '@fortawesome/fontawesome-svg-core'
import { faPencil } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

library.add(faPencil)

const app = createApp(App)

app.component('font-awesome-icon', FontAwesomeIcon)

app.use(createPinia())
app.mount('#app')
