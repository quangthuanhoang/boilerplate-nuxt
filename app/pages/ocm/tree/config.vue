<template>
  <div class="bg-white px-4 py-2 rounded-[10px]">
    <a-tabs v-model:active-key="activeKey">
      <a-tab-pane key="config" tab="Cấu hình cây tổ chức">
        <tree :id="organizationId" :is-edit-mode="isEditMode" @save="handleSave" />
      </a-tab-pane>
      <a-tab-pane key="list" tab="Danh sách cây tổ chức">
        <list />
      </a-tab-pane>
      <template #rightExtra>
        <a-button v-if="activeKey === 'config'" type="primary" @click="toggleEditMode">
          {{ isEditMode ? 'Lưu' : 'Sửa' }}
        </a-button>
      </template>
    </a-tabs>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import List from "~/components/ocm/tree/config/List.vue";
import Tree from "~/components/ocm/tree/config/Tree.vue";

definePageMeta({
  layout: "default",
  middleware: ["authenticated"],
});

useSeoMeta({
  title: "Cấu hình cây tổ chức",
});

const route = useRoute();
const router = useRouter();

const organizationId = route.query.id;

const activeKey = ref("config");
const isEditMode = ref(false);

if (!organizationId) {
  router.replace({ path: "/ocm/tree" });
}

const toggleEditMode = () => {
  if (isEditMode.value) {
    isEditMode.value = false;
  } else {
    isEditMode.value = true;
  }
};

const handleSave = (data: any) => {
  console.log("Dữ liệu cây tổ chức:", data);
  isEditMode.value = false;
};
</script>
