<template>
  <oa-drawer :open="props.visible" :width="drawerWidth" :closable="false">
    <template #title>
      <span class="uppercase"> Gán tổ chức </span>
    </template>
    <template #extra>
      <div class="flex justify-end gap-2">
        <a-button @click="handleClose">Hủy</a-button>
        <a-button type="primary" :loading="submitting" @click="handleSubmit">
          Lưu
        </a-button>
      </div>
    </template>

    <a-form ref="formRef" :model="formData" :rules="formRules" layout="vertical">
      <a-row :gutter="16">
        <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8">
          <a-form-item label="Kênh bán" name="channelId">
            <a-select
              v-model:value="formData.channelId"
              :options="channels"
              placeholder="Chọn kênh bán"
              :field-names="{ label: 'name', value: 'id' }"
              allow-clear
            />
          </a-form-item>
        </a-col>
        <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="16">
          <a-form-item label="Tên tổ chức" name="orgUnitId">
            <a-select
              v-model:value="formData.orgUnitId"
              :options="orgUnitls"
              :field-names="{ label: 'name', value: 'id' }"
              placeholder="Chọn tên tổ chức"
              allow-clear
              @change="handleOrgChange"
            />
          </a-form-item>
        </a-col>
        <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
          <a-form-item label="Loại tổ chức">
            <a-select
              v-model:value="formData.orgUnitType"
              :options="orgUnitTypeOptions"
              placeholder="Chọn loại tổ chức"
              disabled
            />
          </a-form-item>
        </a-col>
        <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
          <a-form-item label="Lãnh đạo tổ chức">
            <a-input v-model:value="formData.headOfUnit" disabled />
          </a-form-item>
        </a-col>
        <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
          <a-form-item label="Tỉnh/ Thành phố">
            <a-input v-model:value="formData.province" disabled />
          </a-form-item>
        </a-col>
      </a-row>
    </a-form>
  </oa-drawer>
</template>

<script setup lang="ts">
import { reactive, ref, watch, nextTick } from "vue";
import { message } from "ant-design-vue";
import type { TerritoryChannel } from "~/pages/ocm/territory/interface/TerritoryChannel";
import type { OrgUnit } from "~/pages/ocm/territory/interface/OrgUnit";

interface Props {
  visible?: boolean;
  selectedRecord?: any;
}

const props = withDefaults(defineProps<Props>(), {
  visible: false,
  selectedRecord: () => ({}),
});

const emit = defineEmits<{
  close: [];
  changeMode: [mode: string];
  success: [];
}>();

const formRef = ref();
const submitting = ref(false);
const channels = ref<any[]>([]);
const orgUnitls = ref<any[]>([]);

const formData = reactive({
  channelId: null as number | null,
  orgUnitId: null as number | null,
  channel: null as TerritoryChannel | null,
  orgUnit: null as OrgUnit | null,
  headOfUnit: "",
  orgUnitType: "",
  province: "",
});

const formRules = {
  channelId: [{ required: true, message: "Kênh bán là bắt buộc", trigger: "blur" }],
  orgUnitId: [{ required: true, message: "Tên tổ chức là bắt buộc", trigger: "blur" }],
};

const { drawerWidth } = useDrawerWidth({
  desktopWidth: "65%",
  mobileWidth: "100%",
});

const { assignChannel } = useGetChannels();
const { getOrgUnitsByReference, getChannelsByReference } = useGetReference();

const loadOrgUnitLs = async () => {
  try {
    const result = await getOrgUnitsByReference();
    orgUnitls.value = result.value || [];
  } catch (error: any) {
    message.error(error?.message);
  }
};

const loadChannelLs = async () => {
  try {
    const result = await getChannelsByReference();
    channels.value = result.value || [];
  } catch (error: any) {
    message.error(error?.message);
  }
};

const orgUnitTypeOptions = [
  { label: "Công ty", value: "COMPANY" },
  { label: "Chi nhánh", value: "BRANCH" },
  { label: "Showroom", value: "SHOWROOM" },
  { label: "Xưởng sửa chữa", value: "WORKSHOP" },
  { label: "Đại lý", value: "PARTNER" },
  { label: "Group", value: "GROUP" },
];

const handleOrgChange = (selectedId: any) => {
  const selectedOrg = orgUnitls.value.find((item: any) => item.id === selectedId);

  if (selectedOrg) {
    formData.headOfUnit = selectedOrg.headOfUnit || "";
    formData.orgUnitType = selectedOrg.orgUnitType || "";
    formData.province = selectedOrg.province || "";
  } else {
    formData.headOfUnit = "";
    formData.orgUnitType = "";
    formData.province = "";
  }
};

const handleClose = () => {
  formRef.value?.resetFields();
  emit("close");
};

const handleSubmit = async () => {
  try {
    await formRef.value.validate();
    submitting.value = true;

    const res = await assignChannel(formData.channelId, {
      refId: [formData.orgUnitId],
      scopeType: "OrgUnit",
    });
    if (res.value) {
      message.success("Gán tổ chức thành công!");
      emit("success");
      handleClose();
    }
  } catch (error: any) {
    message.error(error?.message || "Đã xảy ra lỗi. Vui lòng thử lại sau!");
  } finally {
    submitting.value = false;
  }
};

watch(
  () => props.visible,
  async (newVal) => {
    if (newVal) {
      // Đợi nextTick để đảm bảo form đã render
      await nextTick();
      
      // Reset form
      formRef.value?.resetFields();

      loadChannelLs();
      loadOrgUnitLs();
      
      // Reset formData về giá trị mặc định
      Object.assign(formData, {
        channelId: null,
        orgUnitId: null,
        headOfUnit: "",
        orgUnitType: "",
        province: "",
      });
      
      // Fill data từ selectedRecord sau khi reset
      if (props.selectedRecord && Object.keys(props.selectedRecord).length > 0) {
        // Fill channelId
        const channelId = props.selectedRecord.channelId ?? props.selectedRecord.channel?.channelId ?? props.selectedRecord.channel?.id ?? null;
        if (channelId) {
          formData.channelId = channelId;
        }
        
        // Fill orgUnitId
        const orgUnitId = props.selectedRecord.orgUnitId ?? props.selectedRecord.orgUnit?.id ?? null;
        if (orgUnitId) {
          formData.orgUnitId = orgUnitId;
          // Trigger handleOrgChange để fill các trường phụ
          handleOrgChange(orgUnitId);
        } else {
          // Nếu không có orgUnitId nhưng có data trực tiếp trong selectedRecord
          formData.headOfUnit = props.selectedRecord.headOfUnit || props.selectedRecord.orgUnit?.headOfUnit || "";
          formData.orgUnitType = props.selectedRecord.orgUnitType || props.selectedRecord.orgUnit?.orgUnitType || "";
          formData.province = props.selectedRecord.province || props.selectedRecord.orgUnit?.province || "";
        }
      }
    }
  }
);
</script>

<style scoped>
.ant-form-item {
  margin-bottom: 16px;
}
</style>
