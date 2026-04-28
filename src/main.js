import { createApp } from 'vue'
import App from './App.vue'

// 如果你有全局样式文件（比如 tailwind 的 base 样式），可以在这里引入
// import './assets/main.css' 

const app = createApp(App)

app.mount('#app')