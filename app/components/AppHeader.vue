<template>
  <a-layout-header
    :style="{
      backgroundColor: '#ffffff',
      color: '#253264',
      borderBottom: '1px solid rgba(0, 21, 41, 0.08)',
    }"
    class="flex items-center justify-between px-4!"
  >
    <a-menu
      id="top-header-menu"
      v-model:selected-keys="selectedKeys"
      class="bg-transparent! border-b-0! w-full!"
      mode="horizontal"
      :items="items"
      @click="handleClick"
    />
    <div class="flex items-center justify-center gap-0 mr-4">
      <header-account />
      <header-notification />
    </div>
  </a-layout-header>
</template>

<script setup lang="ts">
import type { MenuProps } from 'ant-design-vue'

const props = defineProps({
  current: {
    type: String,
    required: false,
    default: '1',
  },
})
const emit = defineEmits(['onClick'])
const selectedKeys = ref<string[]>([props.current])
const items = ref<Array<{
  key: string
  label: string
  title: string
  link: string
}>>([
  {
    key: '1',
    label: 'Điều hành',
    title: 'Điều hành',
    link: '/',
  },
  {
    key: '2',
    label: 'Tổ chức',
    title: 'Tổ chức',
    link: '#',
  },
  {
    key: '3',
    label: 'Sản phẩm',
    title: 'Sản phẩm',
    link: '#',
  },
  {
    key: '4',
    label: 'Khách hàng',
    title: 'Khách hàng',
    link: '#',
  },
  {
    key: '5',
    label: 'Showroom',
    title: 'Showroom',
    link: '#',
  },
  {
    key: '6',
    label: 'Xưởng dịch vụ',
    title: 'Xưởng dịch vụ',
    link: '#',
  },
  {
    key: '7',
    label: 'Cung ứng',
    title: 'Cung ứng',
    link: '#',
  },
])
const handleClick: MenuProps['onClick'] = (e) => {
  emit('onClick', e)
}
</script>
<style>
#top-header-menu .ant-menu-title-content {
  font-weight: bold;
  color: #253264;
}
</style>
