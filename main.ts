import App from './App.vue'
// import styles from 'example.module.css'
import { createApp } from 'vue'
import('./async.js').then(mod =>{
  console.log(mod)
})
createApp(App).mount('#app')