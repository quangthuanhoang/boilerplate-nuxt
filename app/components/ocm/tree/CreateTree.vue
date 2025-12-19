<template>
  <oa-drawer :open="props.visible" :width="drawerWidth" :closable="false">
    <template #title>
      <span class="uppercase">
        {{
          props.viewMode === "create"
            ? "Thêm mới cây tổ chức"
            : props.viewMode === "view"
            ? "Chi tiết cây tổ chức"
            : props.viewMode === "edit"
            ? "Chỉnh sửa cây tổ chức"
            : ""
        }}
      </span>
    </template>
    <template #extra>
      <div
        v-if="['create', 'edit'].includes(props.viewMode)"
        class="flex justify-end gap-2"
      >
        <a-button @click="handleClose"> Hủy </a-button>
        <a-button type="primary" @click="handleSubmit"> Lưu </a-button>
      </div>
      <div v-if="['view'].includes(props.viewMode)" class="flex justify-end gap-2">
        <a-button type="primary" @click="handleEdit"> Sửa </a-button>
        <a-button @click="handleClose"> Đóng </a-button>
      </div>
    </template>

    <a-form layout="vertical" ref="formRef" :model="formData" :rules="formRules">
      <a-row :gutter="16">
        <a-col :span="24">
          <a-form-item label="Tên cây tổ chức" name="name">
            <a-input
              v-model:value="formData.name"
              placeholder="Nhập tên cây tổ chức"
              :disabled="props.viewMode === 'view'"
            />
          </a-form-item>
        </a-col>
        <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8">
          <a-form-item label="Mã cây tổ chức" name="code">
            <a-input
              v-model:value="formData.code"
              placeholder="Nhập mã cây tổ chức"
              :disabled="props.viewMode === 'view' || props.viewMode === 'edit'"
              :readonly="props.viewMode === 'edit'"
            />
          </a-form-item>
        </a-col>
        <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8">
          <a-form-item label="Loại cây tổ chức" name="hierarchyType">
            <a-select
              v-model:value="formData.hierarchyType"
              :options="hierarchyTypeOptions"
              :field-names="{ label: 'name', value: 'value' }"
              placeholder="Chọn loại cây tổ chức"
              :disabled="props.viewMode === 'view'"
            />
          </a-form-item>
        </a-col>
        <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8">
          <a-form-item v-if="props.viewMode === 'edit'" label="Trạng thái">
            <a-select
              v-model:value="formData.status"
              placeholder="Chọn trạng thái"
              allow-clear
            >
              <a-select-option :value="1">Hoạt động</a-select-option>
              <a-select-option :value="0">Không hoạt động</a-select-option>
            </a-select>
          </a-form-item>
        </a-col>
        <a-col :span="24">
          <a-form-item label="Mô tả">
            <a-textarea
              v-model:value="formData.description"
              :rows="4"
              placeholder="Nhập mô tả"
              :disabled="props.viewMode === 'view'"
            />
          </a-form-item>
        </a-col>
      </a-row>
    </a-form>
  </oa-drawer>
</template>

<script setup lang="ts">
import { reactive, ref, watch } from "vue";
import { message } from "ant-design-vue";

const useDrawerWidth = (config: any) => ({
  drawerWidth: ref(config.desktopWidth || "50%"),
});

interface Props {
  visible?: boolean;
  viewMode?: "create" | "view" | "edit";
  selectedRecord?: any;
}

interface CreatePayload {
  hierarchyType: string;
  code: string;
  name: string;
  description: string;
  status: number;
}

interface UpdatePayload {
  hierarchyType: string;
  name: string;
  description: string;
  status: number;
}

const props = withDefaults(defineProps<Props>(), {
  visible: false,
  viewMode: "view",
  selectedRecord: {},
});

const emit = defineEmits<{
  close: [];
  changeMode: [mode: string];
  success: [];
}>();

const { drawerWidth } = useDrawerWidth({
  desktopWidth: "50%",
  mobileWidth: "100%",
});

const formData = reactive({
  code: "",
  name: "",
  hierarchyType: null as string | null,
  description: "",
  status: 1,
});

const formRef = ref();
const globalListStore = useGlobalListStore();
const { createOrgHierarchy, updateOrgHierarchy } = useGetOrgHierarchy();

const formRules = {
  code: [{ required: true, message: "Mã cây tổ chức là bắt buộc", trigger: "blur" }],
  name: [{ required: true, message: "Tên cây tổ chức là bắt buộc", trigger: "blur" }],
  hierarchyType: [
    { required: true, message: "Loại cây tổ chức là bắt buộc", trigger: "blur" },
  ],
};

const hierarchyTypeOptions = ref<any[]>([]);

const handleClose = () => {
  formRef.value?.resetFields();
  emit("close");
};

const handleSubmit = async () => {
  await formRef.value.validate();
  const payload = {
    hierarchyType: formData.hierarchyType,
    name: formData.name,
    description: formData.description,
    status: formData.status,
  };

  try {
    if (props.viewMode === "create") {
      const result = await createOrgHierarchy({
        ...payload,
        code: formData.code,
      } as CreatePayload);
      if (result.value) {
        message.success("Thêm mới cây tổ chức thành công!");
        emit("success");
        handleClose();
      }
    } else if (props.viewMode === "edit") {
      const hierarchyId = props.selectedRecord?.id;
      const result = await updateOrgHierarchy(hierarchyId, payload as UpdatePayload);
      if (result.value) {
        message.success("Cập nhật cây tổ chức thành công!");
        emit("success");
        handleClose();
      }
    }
  } catch (error: any) {
    message.error(error?.message || "Đã xảy ra lỗi. Vui lòng thử lại sau!");
  }
};

const loadGlobal = async () => {
  hierarchyTypeOptions.value = await globalListStore.getGlobalItemByCode('OAP_HIERARCHY_TYPE')
}
loadGlobal();

const handleEdit = () => {
  emit("changeMode", "edit");
};

watch(
  () => props.visible,
  async (newVal) => {
    if (newVal) {
      if (props.viewMode === "view" || props.viewMode === "edit") {
        Object.assign(formData, {
          code: props.selectedRecord.code || "",
          name: props.selectedRecord.name || "",
          hierarchyType: props.selectedRecord.hierarchyType || null,
          description: props.selectedRecord.description || "",
          status: props.selectedRecord.status || 1,
        });
      }
    } else {
      Object.assign(formData, {
        code: "",
        name: "",
        hierarchyType: null,
        description: "",
        status: 1,
      });
    }
  }
);
</script>
