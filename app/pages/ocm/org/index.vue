<template>
  <div class="flex flex-col gap-4">
    <org-unit-list />
  </div>
</template>

<script setup lang="ts">
import OrgUnitList from "../../../components/ocm/org/OrgUnitList.vue";

definePageMeta({
  layout: "default",
  middleware: ["authenticated"],
});

useSeoMeta({
  title: "Quản lý tổ chức",
});
</script>
