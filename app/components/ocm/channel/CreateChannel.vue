<template>
  <oa-drawer :open="props.visible" :width="drawerWidth" :closable="false">
    <template #title>
      <span class="uppercase">
        {{ titleMap[props.viewMode] }}
      </span>
    </template>
    <template #extra>
      <div
        v-if="['create', 'edit'].includes(props.viewMode)"
        class="flex justify-end gap-2"
      >
        <a-button @click="handleClose">Hủy</a-button>
        <a-button type="primary" :loading="submitting" @click="handleSubmit"
          >Lưu</a-button
        >
      </div>
      <div v-if="props.viewMode === 'view'" class="flex justify-end gap-2">
        <a-button type="primary" @click="handleEdit">Sửa</a-button>
        <a-button @click="handleClose">Đóng</a-button>
      </div>
    </template>

    <a-form
      v-if="['edit', 'create'].includes(props.viewMode)"
      ref="formRef"
      :model="formData"
      :rules="formRules"
      layout="vertical"
    >
      <a-row :gutter="16">
        <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8">
          <a-form-item label="Mã kênh bán" name="code">
            <a-input v-model:value="formData.code" placeholder="Nhập mã kênh bán" />
          </a-form-item>
        </a-col>
        <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="16">
          <a-form-item label="Tên kênh bán" name="name">
            <a-input v-model:value="formData.name" placeholder="Nhập tên kênh bán" />
          </a-form-item>
        </a-col>
        <a-col :span="24">
          <a-form-item label="Mô tả">
            <a-textarea
              :rows="4"
              v-model:value="formData.description"
              placeholder="Nhập mô tả"
            />
          </a-form-item>
        </a-col>
      </a-row>
    </a-form>
    <a-form v-else class="flex flex-col gap-4">
      <a-card title="">
        <a-form ref="formRef" :model="formData" :rules="formRules">
          <a-row :gutter="16">
            <a-col :span="4" class="font-bold mb-1"> Mã kênh bán </a-col>
            <a-col :span="20"> {{ formData.code }} </a-col>
            <a-col :span="4" class="font-bold mb-1"> Tên kênh bán </a-col>
            <a-col :span="20"> {{ formData.name }} </a-col>
            <a-col :span="4" class="font-bold"> Mô tả </a-col>
            <a-col :span="20"> {{ formData.description }} </a-col>
          </a-row>
        </a-form>
      </a-card>
    </a-form>
  </oa-drawer>
</template>

<script setup lang="ts">
import { reactive, ref, watch, nextTick } from "vue";
import { message, Form } from "ant-design-vue";

interface Props {
  visible?: boolean;
  viewMode?: "create" | "edit" | "view";
  selectedRecord?: any;
}

const props = withDefaults(defineProps<Props>(), {
  visible: false,
  viewMode: "view",
  selectedRecord: () => ({}),
});

const emit = defineEmits<{
  close: [];
  changeMode: [mode: string];
  success: [];
}>();

const titleMap = {
  create: "Thêm mới kênh bán",
  edit: "Chỉnh sửa kênh bán",
  view: "Chi tiết kênh bán",
};

const formRef = ref();
const submitting = ref(false);

const formData = reactive({
  code: "",
  name: "",
  description: "",
  status: 1,
});

const formRules = {
  code: [{ required: true, message: "Mã kênh bán là bắt buộc", trigger: "blur" }],
  name: [{ required: true, message: "Tên kênh bán là bắt buộc", trigger: "blur" }],
};

const { drawerWidth } = useDrawerWidth({
  desktopWidth: "65%",
  mobileWidth: "100%",
});

const { createChannel, updateChannel } = useGetChannels();

const handleClose = () => {
  formRef.value?.resetFields();
  emit("close");
};

const handleSubmit = async () => {
  try {
    await formRef.value.validate();
    submitting.value = true;

    if (props.viewMode === "create") {
      const res = await createChannel({
        ...formData,
      });
      if (res.value) {
        message.success("Thêm mới kênh bán thành công!");
        emit("success");
        handleClose();
      }
    } else if (props.viewMode === "edit") {
      const res = await updateChannel(props.selectedRecord?.channelId, {
        ...formData,
      });
      if (res.value) {
        message.success("Cập nhật kênh bán thành công!");
        emit("success");
        handleClose();
      }
    }
  } catch (error: any) {
    message.error(error?.message || "Đã xảy ra lỗi. Vui lòng thử lại sau!");
  } finally {
    submitting.value = false;
  }
};

const handleEdit = () => {
  emit("changeMode", "edit");
};

watch(
  () => props.visible,
  async (newVal) => {
    if (newVal) {
      await nextTick();
      if (props.viewMode === "view" || props.viewMode === "edit") {
        Object.assign(formData, {
          code: props.selectedRecord.code || "",
          name: props.selectedRecord.name || "",
          description: props.selectedRecord.description || "",
          status: props.selectedRecord.status || 1,
        });
      }
    } else {
      Object.assign(formData, {
        code: "",
        name: "",
        description: "",
        status: 1,
      });
    }
  }
);
</script>

<style scoped>
.ant-form-item {
  margin-bottom: 16px;
}
</style>
