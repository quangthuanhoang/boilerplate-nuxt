<template>
  <a-button
    v-bind="$attrs"
    class="flex items-center"
  >
    <template #icon>
      <slot name="icon" />
    </template>
    <slot />
  </a-button>
</template>
