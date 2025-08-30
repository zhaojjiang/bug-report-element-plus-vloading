import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import "element-plus/dist/index.css"
import { vLoading } from 'element-plus'

const app = createApp(App)

app.directive('loading', vLoading)

app.mount('#app')
