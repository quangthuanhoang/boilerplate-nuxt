<template>
    <a-drawer :open="props.visible" :width="drawerWidth" :closable="false">
      <template #title>
        <span class="uppercase"> Gán tổ chức </span>
      </template>
      <template #extra>
        <div class="flex justify-end gap-2">
          <a-button @click="handleClose">Hủy</a-button>
          <a-button type="primary" :loading="submitting" @click="handleSubmit"
            >Lưu</a-button
          >
        </div>
      </template>
  
      <a-form ref="formRef" :model="formData" :rules="formRules" layout="vertical">
        <a-row :gutter="16">
          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8">
            <a-form-item label="Vùng thị trường" name="territoryId">
              <a-select
                v-model:value="formData.territoryId"
                :options="territories"
                placeholder="Chọn vùng"
                allow-clear
              />
            </a-form-item>
          </a-col>
          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
            <a-form-item label="Tên tổ chức" name="orgUnitId">
              <a-select
                v-model:value="formData.orgUnitId"
                :options="orgUnits"
                placeholder="Chọn tổ chức"
                allow-clear
                @change="handleOrgChange"
              />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8">
            <a-form-item label="Loại tổ chức">
              <a-select
                v-model:value="formData.orgUnitType"
                :options="organizationTypeOptions"
                placeholder="Loại tổ chức"
                disabled
              />
            </a-form-item>
          </a-col>
          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
            <a-form-item label="Lãnh đạo tổ chức">
              <a-input v-model:value="formData.headOfUnit" disabled />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
            <a-form-item label="Tỉnh/ Thành phố">
              <a-input v-model:value="formData.province" disabled />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-drawer>
  </template>
  
  <script setup lang="ts">
  import { reactive, ref, watch, nextTick } from "vue";
  import { message } from "ant-design-vue";
  import { channelsService } from "~/services/ocm/channelsService";
  import { referenceService } from "~/services/ocm/referenceService";
import type { TerritoryRecord } from "~/pages/ocm/territory/interface/TerritoryRecord";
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
  const territories = ref<any[]>([]);
  const channels = ref<any[]>([]);
  const orgUnits = ref<any[]>([]);
  
  const loadChannels = async () => {
    const result = await channelsService.getChannels({
      page: 0,
      size: 1000,
    });
    const list = result?.value?.content || result?.value || [];
    channels.value = Array.isArray(list)
      ? list.map((item: any) => ({
          label: [item.code, item.name].filter(Boolean).join(" - ") || "",
          value: item.orgUnitId ?? item.id ?? item.code ?? item.name ?? "",
        }))
      : [];
  };

  const loadOrgUnits = async () => {
    const result = await referenceService.getOrgUnitsByReference();
    const list = result?.value?.content || result?.value || [];
  orgUnits.value = Array.isArray(list)
    ? list
        .filter((item: any) => item?.status != 0 || item?.status != '0' || item?.status != false)
        .map((item: any) => ({
          id: item.id,
          label: item.name || "Không rõ tên",
          value: item.id,
          orgUnitType: item.orgUnitType,
          headOfUnit: item.headOfUnit,
          province: item.province,
          commune: item.commune,
        }))
    : [];
  };
  
  loadChannels();
  loadOrgUnits();

  const organizationTypeOptions = [
    { label: "Công ty", value: "COMPANY" },
    { label: "Chi nhánh", value: "BRANCH" },
    { label: "Showroom", value: "SHOWROOM" },
    { label: "Xưởng sửa chữa", value: "WORKSHOP" },
    { label: "Đại lý", value: "DEALER" },
    { label: "Group", value: "GROUP" },
  ];

  const formData = reactive({
    territoryId: null as number | null,
    orgUnitId: null as number | null,
    orgUnitType: "",
    province: "",
    commune: "",
    headOfUnit: "",
    unitLogo: "",
    unitLogoUrl: "",
  });
  
  const formRules = {
    territoryId: [{ required: true, message: "Vùng là bắt buộc", trigger: "blur" }],
    orgUnitId: [{ required: true, message: "Tên tổ chức là bắt buộc", trigger: "blur" }],
  };
  
  const { drawerWidth } = useDrawerWidth({
    desktopWidth: "65%",
    mobileWidth: "100%",
  });
  
  const { getTerritories, assignTerritory } = useGetTerritories();
  
  const loadTerritories = async () => {
    const result = await getTerritories();
    const list = result?.value?.content || result?.value || [];
    territories.value = Array.isArray(list)
      ? list
          .filter((item: any) => item?.status !== 0 || item?.status !== '0' || item?.status !== false)
          .map((item: any) => ({
            label: item.name ?? "",
            value: item.id ?? "",
            code: item.code ?? "",
          }))
      : [];
  };

  loadTerritories();
  
  const handleClose = () => {
    formRef.value?.resetFields();
  
    emit("close");
  };
  
  const handleSubmit = async () => {
    try {
      await formRef.value.validate();
      
      if (!formData.territoryId) {
        message.error("Vui lòng chọn vùng thị trường");
        return;
      }
      if (!formData.orgUnitId) {
        message.error("Vui lòng chọn tổ chức");
        return;
      }
      
      submitting.value = true;
  
      const territoryId = typeof formData.territoryId === 'number' 
        ? String(formData.territoryId) 
        : formData.territoryId;
      
      const orgUnitId = typeof formData.orgUnitId === 'number' 
        ? formData.orgUnitId 
        : Number(formData.orgUnitId);
      
      await assignTerritory(territoryId, {
        orgUnitId: orgUnitId,
      });
      message.success("Gán tổ chức thành công!");
  
      emit("success");
      handleClose();
    } catch (error: any) {
      console.error('Assign territory error:', error);
      message.error(error?.message || "Có lỗi xảy ra");
    } finally {
      submitting.value = false;
    }
  };
  
  const handleOrgChange = (selectedId: any) => {
  const selectedOrg = orgUnits.value.find(
    (item: any) => item.id === selectedId || item.value === selectedId
  );

    if (selectedOrg) {
      formData.headOfUnit = selectedOrg.headOfUnit || "";
      formData.orgUnitType = selectedOrg.orgUnitType || "";
      formData.province = selectedOrg.province || "";
      formData.commune = selectedOrg.commune || "";
    } else {
      formData.headOfUnit = "";
      formData.orgUnitType = "";
      formData.province = "";
      formData.commune = "";
    }
  };

  watch(
    () => props.visible,
    async (newVal) => {
      if (newVal) {
        await nextTick();
        
        formRef.value?.resetFields();
        
        Object.assign(formData, {
          territoryId: null,
          orgUnitId: null,
          orgUnitType: "",
          province: "",
          commune: "",
          headOfUnit: "",
        });
        
        if (props.selectedRecord && Object.keys(props.selectedRecord).length > 0) {
          formData.territoryId = props.selectedRecord.territoryId ?? props.selectedRecord.territory?.id ?? null;
          formData.orgUnitId = props.selectedRecord.orgUnitId ?? props.selectedRecord.orgUnit?.id ?? null;
          
          if (formData.orgUnitId) {
            handleOrgChange(formData.orgUnitId);
          } else {
            formData.headOfUnit = props.selectedRecord.headOfUnit || props.selectedRecord.orgUnit?.headOfUnit || "";
            formData.orgUnitType = props.selectedRecord.orgUnitType || props.selectedRecord.orgUnit?.orgUnitType || "";
            formData.province = props.selectedRecord.province || props.selectedRecord.orgUnit?.province || "";
            formData.commune = props.selectedRecord.commune || props.selectedRecord.orgUnit?.commune || "";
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
  