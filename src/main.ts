import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
// import './style.less'

const app = createApp(App)   // 先创建 Vue 应用实例
app.use(createPinia())       // 注册 Pinia
app.use(router)              // 注册 Vue Router
app.use(ElementPlus)         // 注册 ElementPlus
app.mount('#app')            // 最后挂载
