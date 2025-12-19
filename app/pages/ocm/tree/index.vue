<template>
  <div class="flex flex-col gap-4">
    <tree-list />
  </div>
</template>

<script setup lang="ts">
import TreeList from "../../../components/ocm/tree/TreeList.vue";
definePageMeta({
  layout: "default",
  middleware: ["authenticated"],
});

useSeoMeta({
  title: "Cây tổ chức",
});
</script>
