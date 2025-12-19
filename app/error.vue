<script setup lang="ts">
import type { NuxtError } from '#app'
import { ArrowLeftOutlined } from "@ant-design/icons-vue"

definePageMeta({
  layout: 'blank',
})
const props = defineProps({
  error: Object as () => NuxtError,
})
const message = computed(() => {
  switch (props.error?.statusCode) {
    case 404:
      return 'Xin lỗi, trang bạn vừa truy cập không tồn tại'
    case 500:
      return 'Xin lỗi, trang bạn vừa truy cập đang bị lỗi'
    case 403:
      return 'Xin lỗi, Bạn không có quyền truy cập'
    default:
      return 'Đã có lỗi xảy ra!'
  }
})
const status = computed(() => {
  switch (props.error?.statusCode) {
    case 404:
    case 500:
    case 403:
      return props.error.statusCode
    default:
      return 'error'
  }
})
const handleError = () => clearError({ redirect: '/' })
useSeoMeta({
  title: message
})
</script>

<template>
  <div class="flex flex-col justify-center items-center w-full min-h-lvh">
    <a-result :status="status" :title="error?.statusCode" :sub-title="message">
      <template #extra>
        <div class="w-full flex justify-center items-center">
          <a-button class="flex! justify-center items-center py-2! h-auto!" type="primary" @click="handleError">
            <template #icon>
              <ArrowLeftOutlined/>
            </template>
            Quay lại trang chủ
          </a-button>
        </div>
      </template>
    </a-result>
  </div>
</template>
