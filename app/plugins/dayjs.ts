import { defineNuxtPlugin } from '#app'
import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc.js'
import customParseFormat from 'dayjs/plugin/customParseFormat'
import locale_vi from 'dayjs/locale/vi'

dayjs.locale(locale_vi)
dayjs.extend(customParseFormat)
dayjs.extend(utc)

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.provide('dayjs', dayjs)
})
