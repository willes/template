import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import 'virtual:uno.css'
import 'vant/lib/index.css'
import '@/styles/app.less'
import pinia from '@/stores'
import vant from 'vant'
import './premission'
const app = createApp(App)

app.use(pinia)
app.use(router).use(vant)

app.mount('#app')
