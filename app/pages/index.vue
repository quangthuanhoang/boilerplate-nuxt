<template>
  <a-card class="bg-white" :body-style="{ 'min-height': 'calc(100vh - 150px)', 'display': 'flex', 'justify-content': 'center', 'align-items': 'center'}" style="min-height: calc(100vh - 130px);">
      <nuxt-img src="/logo-light.png" alt="Tasco Auto" class="w-1/2 flex justify-center items-center" />
  </a-card>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'default',
middleware: []
})
useSeoMeta({
  title: 'Quản lý tổ chức | Tasco Auto',
})
</script>
