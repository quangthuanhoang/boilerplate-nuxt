import { defineNuxtPlugin } from '#app'
import Antd from 'ant-design-vue'
import 'ant-design-vue/dist/reset.css'

export default defineNuxtPlugin((nuxtApp) => {
// Đăng ký Ant Design Vue toàn cục
  nuxtApp.vueApp.use(Antd)
})
