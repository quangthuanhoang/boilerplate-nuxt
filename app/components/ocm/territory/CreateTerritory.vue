<template>
    <a-drawer :open="props.visible" :width="drawerWidth" :closable="false">
      <template #title>
        <span class="uppercase">
          {{
            props.viewMode === "create"
              ? "Thêm mới vùng thị trường"
              : props.viewMode === "view"
              ? "Chi tiết vùng thị trường"
              : props.viewMode === "edit"
              ? "Chỉnh sửa vùng thị trường"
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
      <a-button type="primary" :loading="props.submitting" @click="handleSubmit">
        Lưu
      </a-button>
        </div>
        <div v-if="['view'].includes(props.viewMode)" class="flex justify-end gap-2">
          <a-button type="primary" @click="handleEdit"> Sửa </a-button>
          <a-button @click="handleClose"> Đóng </a-button>
        </div>
      </template>
  
      <a-form
        v-if="['create', 'edit'].includes(props.viewMode)"
        ref="formRef"
        :model="form"
        :rules="formRules"
        layout="vertical"
      >
        <a-row :gutter="16">
          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8">
            <a-form-item label="Mã vùng thị trường" name="code">
              <a-input
                v-model:value="form.code"
                placeholder="Nhập mã vùng thị trường"
              />
            </a-form-item>
          </a-col>
          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="16">
            <a-form-item label="Tên vùng thị trường" name="name">
              <a-input
                v-model:value="form.name"
                placeholder="Nhập tên vùng thị trường"
              />
            </a-form-item>
          </a-col>
          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="16">
            <a-form-item label="Quản lý vùng" name="territoryManager">
              <a-input
                v-model:value="form.territoryManager"
                placeholder="Nhập người quản lý vùng"
              />
            </a-form-item>
          </a-col>
          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8">
            <a-form-item label="Cấp vùng" name="territoryType">
              <a-select
                v-model:value="form.territoryType"
                :options="territoryLevelOptions"
                placeholder="Chọn cấp vùng"
                allow-clear
              />
            </a-form-item>
          </a-col>
          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="16">
            <a-form-item label="Vùng thị trường cấp cha" name="parentId">
              <a-select
                v-model:value="form.parentId"
                :options="territoryParentOptions"
                placeholder="Chọn vùng thị trường cấp cha"
                :disabled="form.territoryType === 'REGIONAL_LEVEL'"
              />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8">
            <a-form-item label="Kênh bán" name="channelIds">
              <a-select
                v-model:value="form.channelIds"
                mode="multiple"
                :options="channelOptions"
                placeholder="Chọn kênh bán"
              />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
      <a-form v-else layout="vertical">
        <a-row :gutter="16">
          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8">
            <a-form-item label="Mã vùng thị trường">
              <a-input
                v-model:value="form.code"
                placeholder="Nhập mã vùng thị trường"
                disabled
              />
            </a-form-item>
          </a-col>
          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="16">
            <a-form-item label="Tên vùng thị trường">
              <a-input
                v-model:value="form.name"
                placeholder="Nhập tên vùng thị trường"
                disabled
              />
            </a-form-item>
          </a-col>
          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="16">
            <a-form-item label="Quản lý vùng">
              <a-input
                v-model:value="form.territoryManager"
                placeholder="Nhập người quản lý vùng"
                disabled
              />
            </a-form-item>
          </a-col>
          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8">
            <a-form-item label="Cấp vùng">
              <a-select
                v-model:value="form.territoryType"
                :options="territoryLevelOptions"
                placeholder="Chọn cấp vùng"
                allow-clear
                disabled
              />
            </a-form-item>
          </a-col>
          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="16">
            <a-form-item label="Vùng thị trường cấp cha">
              <a-select
                v-model:value="form.parentId"
                :options="territoryParentOptions"
                placeholder="Chọn vùng thị trường cấp cha"
                disabled
              />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8">
            <a-form-item label="Kênh bán">
              <a-select
                v-model:value="form.channelIds"
                mode="multiple"
                :options="channelOptions"
                placeholder="Chọn kênh bán"
                disabled
              />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-drawer>
  </template>
  
<script setup lang="ts">
import { reactive, ref, watch, toRaw } from "vue";
import { message } from "ant-design-vue";
import { useGetChannels } from "~/composables/ocm/useGetChannels";
import { useGetTerritories } from "~/composables/ocm/useGetTerritoryService";
import { useDrawerWidth } from "~/composables/useDrawerWidth";
import { TERRITORY_TYPE_OPTIONS } from "~/utils/territory";
import { useGetReference } from "~/composables/ocm/useGetReferenceService";
import type { TerritoryChannel } from "~/pages/ocm/territory/interface/TerritoryChannel";
import type { TerritoryRecord } from "~/pages/ocm/territory/interface/TerritoryRecord";
interface Props {
  visible?: boolean;
  viewMode?: string;
  selectedRecord?: any;
  submitting?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  visible: false,
  viewMode: "view",
  selectedRecord: {},
  submitting: false,
});

const emit = defineEmits<{
  close: [];
  submit: [data: typeof form];
  changeMode: [mode: string];
}>();

const { drawerWidth } = useDrawerWidth({
  desktopWidth: "50%",
  mobileWidth: "100%",
});

const formRef = ref();

const form = reactive({
  parentId: null as number | null,
  territoryType: null as string | null,
  channelIds: [] as number[],
  code: "",
  name: "",
  territoryManager: "",
});

const formRules = {
  code: [{ required: true, message: "Mã vùng thị trường là bắt buộc", trigger: "blur" }],
  name: [{ required: true, message: "Tên vùng thị trường là bắt buộc", trigger: "blur" }],
  territoryType: [{ required: true, message: "Cấp vùng là bắt buộc", trigger: "change" }],
};

const channelOptions = ref<{ label: string; value: string | number }[]>([]);
const { getChannels } = useGetChannels();

const loadChannels = async () => {
  if (channelOptions.value.length) return;
  try {
    const result = await getChannels({
      page: 0,
      size: 1000,
    });
    const list = result?.value?.content || result?.value || [];
    channelOptions.value = Array.isArray(list)
      ? list.map((item: any) => ({
          label: [item.code, item.name].filter(Boolean).join(" - ") || item.name || "Không rõ tên",
          value: item.id ?? item.channelId ?? "",
        }))
      : [];
  } catch (error: any) {
    message.error(error?.message || "Không thể tải danh sách kênh bán");
  }
};

const territoryLevelOptions = TERRITORY_TYPE_OPTIONS;
const territoryParentOptions = ref<{ label: string; value: string | number }[]>([]);
const { getTerritoriesByReference } = useGetReference();

const loadTerritoryParents = async ( id: string | number | null = null) => {
  if (territoryParentOptions.value.length) return;
  try {
    const result = await getTerritoriesByReference();
    const list = result?.value?.content || result?.value || [];
    const filteredList = id ? list.filter((item: any) => item.id !== id) : list;
    territoryParentOptions.value = Array.isArray(filteredList)
      ? filteredList.map((item: any) => ({
          label: item.name,
          value: item.id,
        }))
      : [];
  } catch (error: any) {
    message.error(error?.message || "Không thể tải danh sách vùng cấp cha");
  }
};

const handleClose = () => {
  formRef.value?.resetFields();
  emit("close");
};

const handleSubmit = async () => {
  try {
    await formRef.value.validate();
    const raw = toRaw(form);
    const payload =
      typeof structuredClone === "function"
        ? structuredClone(raw)
        : JSON.parse(JSON.stringify(raw));
    emit("submit", payload);
  } catch (error) {
    return;
  }
};

const handleEdit = () => {
  emit("changeMode", "edit");
};

watch(
  () => props.visible,
  async (newVal) => {
    if (newVal) {
      loadChannels();
      loadTerritoryParents(props.selectedRecord?.id);
    } else {
      formRef.value?.resetFields();
      Object.assign(form, {
        code: "",
        name: "",
        territoryType: null,
        channelIds: [],
        parentId: null,
        territoryManager: "",
      });
    }
  }
);

watch(
  () => props.selectedRecord,
  (val) => {
    if (val) {
      const parentId = val.parentId ?? (typeof val.parent === 'object' && val.parent !== null ? val.parent.id : null);
      
      let channelIds: number[] = [];
      if (val.channelIds && Array.isArray(val.channelIds)) {
        channelIds = val.channelIds;
      } else if (val.channels && Array.isArray(val.channels)) {
        channelIds = val.channels.map((ch: any) => {
          const channelId = ch.channelId ?? ch.id;
          return typeof channelId === 'number' ? channelId : (typeof channelId === 'string' ? Number(channelId) : null);
        }).filter((id: number | null): id is number => id !== null && !isNaN(id));
      }
      
      Object.assign(form, {
        code: val.code || "",
        name: val.name || "",
        territoryType: val.territoryType ?? null,
        channelIds: channelIds,
        parentId: parentId,
        territoryManager: val.territoryManager ?? val.regionManager ?? "",
      });
    }
  },
  { immediate: true }
);
</script>