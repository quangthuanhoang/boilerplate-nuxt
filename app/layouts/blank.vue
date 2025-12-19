<template>
  <a-config-provider
    :theme="{
      token: {
        colorPrimary: '#203368',
      },
    }"
  >
    <a-layout>
      <slot />
    </a-layout>
  </a-config-provider>
</template>

<script setup lang="ts">
</script>
