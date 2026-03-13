// import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { useAuthStore } from './stores/auth'
// import axios from 'axios'
import App from './App.vue'
import router from './router'


// axios.defaults.baseURL = 'http://localhost:8000'
// axios.defaults.withCredentials = true
// axios.defaults.withXSRFToken = true

// export default axios


const app = createApp(App)

const pinia = createPinia()

app.use(pinia)
app.use(router)

const authStore = useAuthStore()



authStore.attempt().finally(() => {
   console.log('Authentication attempt completed df')
})

app.mount('#app')
