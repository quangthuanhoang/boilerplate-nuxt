<script setup lang="ts">
import { IconX } from '@tabler/icons-vue'
</script>
<template>
  <a-drawer
      v-bind="$attrs"
      class="rounded-md"
      :content-wrapper-style="{ padding: '1rem', background: 'transparent', boxShadow: 'none' }"
  >
    <template v-if="$slots['title']" #title>
      <slot name="title"/>
    </template>
    <template v-if="$slots['extra']" #extra>
      <slot name="extra"/>
    </template>
    <template  v-if="$slots['footer']" #footer>
      <slot name="footer"/>
    </template>
    <template v-if="$slots['closeIcon']" #closeIcon>
      <slot name="closeIcon"/>
    </template>
    <template v-else #closeIcon>
      <slot name="closeIcon">
        <IconX size="18"/>
      </slot>
    </template>
    <slot/>
  </a-drawer>
</template>
