<template>
  <oa-drawer :open="props.visible" :width="drawerWidth" :closable="false">
    <template #title>
      <span class="uppercase">
        {{
          props.viewMode === "create"
            ? "Thêm mới tổ chức"
            : props.viewMode === "view"
            ? "Chi tiết tổ chức"
            : props.viewMode === "edit"
            ? "Chỉnh sửa tổ chức"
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

    <a-form ref="formRef" layout="vertical" :model="formData" :rules="formRules">
      <a-row :gutter="16">
        <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8">
          <a-form-item label="Mã tổ chức" name="code">
            <a-input
              v-model:value="formData.code"
              placeholder="Nhập mã tổ chức"
              :disabled="props.viewMode === 'view' || props.viewMode === 'edit'"
              :readonly="props.viewMode === 'edit'"
            />
          </a-form-item>
        </a-col>
        <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="16">
          <a-form-item label="Tên tổ chức" name="name">
            <a-input
              v-model:value="formData.name"
              placeholder="Nhập tên tổ chức"
              :disabled="props.viewMode === 'view'"
            />
          </a-form-item>
        </a-col>
        <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8">
          <a-form-item label="Loại tổ chức" name="orgUnitType">
            <a-select
              v-model:value="formData.orgUnitType"
              :options="orgUnitTypeOptions"
              :field-names="{ label: 'name', value: 'value' }"
              placeholder="Chọn loại tổ chức"
              :disabled="props.viewMode === 'view'"
            />
          </a-form-item>
        </a-col>
        <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8">
          <a-form-item label="Kênh">
            <a-select
              v-model:value="formData.channelIds"
              :field-names="{ label: 'name', value: 'channelId' }"
              :options="channels"
              placeholder="Chọn kênh"
              mode="multiple"
              :disabled="props.viewMode === 'view'"
            />
          </a-form-item>
        </a-col>
        <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8">
          <a-form-item label="Vùng">
            <a-select
              v-model:value="formData.territoryId"
              :options="territories"
              :field-names="{ label: 'name', value: 'id' }"
              placeholder="Chọn vùng"
              :disabled="props.viewMode === 'view'"
            />
          </a-form-item>
        </a-col>
        <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8">
          <a-form-item label="Công ty">
            <a-select
              v-model:value="formData.companyId"
              :options="companies"
              :field-names="{ label: 'companyName', value: 'companyId' }"
              placeholder="Chọn công ty"
              :disabled="props.viewMode === 'view'"
            />
          </a-form-item>
        </a-col>
        <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8">
          <a-form-item label="Công ty cấp 1">
            <a-select
              v-model:value="formData.companyIdLevel1"
              :options="parentCompanyOptions"
              placeholder="Chọn công ty cấp 1"
              :disabled="props.viewMode === 'view'"
            />
          </a-form-item>
        </a-col>
        <a-col :xs="0" :sm="0" :md="0" :lg="0" :xl="8">
          <a-form-item label=" " />
        </a-col>
        <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8">
          <a-form-item label="Tỉnh/ Thành phố">
            <a-select
              v-model:value="formData.province"
              :options="provinces"
              :field-names="{ label: 'name', value: 'areaCode' }"
              placeholder="Chọn tỉnh/thành phố"
              :disabled="props.viewMode === 'view'"
              @change="handleProvinceChange"
            />
          </a-form-item>
        </a-col>
        <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8">
          <a-form-item label="Xã/ Phường">
            <a-select
              v-model:value="formData.commune"
              :options="communes"
              :field-names="{ label: 'name', value: 'areaCode' }"
              placeholder="Chọn xã/phường"
              :disabled="!formData.province || props.viewMode === 'view'"
            />
          </a-form-item>
        </a-col>
        <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8">
          <a-form-item label="SĐT liên hệ">
            <a-input
              v-model:value="formData.contactPhone"
              placeholder="Nhập SĐT liên hệ"
              :disabled="props.viewMode === 'view'"
            />
          </a-form-item>
        </a-col>
        <a-col :span="24">
          <a-form-item label="Địa chỉ cụ thể">
            <a-input
              v-model:value="formData.address"
              placeholder="Nhập địa chỉ cụ thể"
              :disabled="props.viewMode === 'view'"
            />
          </a-form-item>
        </a-col>
        <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="16">
          <a-form-item label="Lãnh đạo tổ chức">
            <a-input
              v-model:value="formData.headOfUnit"
              placeholder="Nhập tên lãnh đạo tổ chức"
              :disabled="props.viewMode === 'view'"
            />
          </a-form-item>
        </a-col>
        <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8">
          <a-form-item label="Logo tổ chức">
            <input
              ref="fileInputRef"
              type="file"
              accept="image/*"
              style="display: none"
              @change="handleFileChange"
            />

            <div class="image-upload-wrapper">
              <div v-if="logoPreview" class="image-preview-container">
                <img :src="logoPreview" alt="Logo" class="preview-image" />
                <div v-if="props.viewMode !== 'view'" class="image-actions">
                  <a-tooltip title="Xem ảnh">
                    <a-button
                      type="text"
                      size="small"
                      class="action-btn"
                      @click.stop="handleViewImage"
                    >
                      <EyeOutlined />
                    </a-button>
                  </a-tooltip>
                  <a-tooltip title="Thay đổi ảnh">
                    <a-button
                      type="text"
                      size="small"
                      class="action-btn"
                      @click.stop="handleChangeImage"
                    >
                      <EditOutlined />
                    </a-button>
                  </a-tooltip>
                  <a-tooltip title="Xóa ảnh">
                    <a-button
                      type="text"
                      size="small"
                      danger
                      class="action-btn"
                      @click.stop="handleDeleteImage"
                    >
                      <DeleteOutlined />
                    </a-button>
                  </a-tooltip>
                </div>

                <div
                  v-if="props.viewMode === 'view'"
                  class="view-overlay"
                  @click="handleViewImage"
                >
                  <EyeOutlined style="font-size: 24px; color: white" />
                </div>
              </div>

              <div
                v-else-if="!logoPreview && props.viewMode !== 'view'"
                class="upload-area"
                @click="triggerFileInput"
              >
                <PlusOutlined style="font-size: 24px; color: #999" />
                <div style="margin-top: 8px; color: #999">Tải lên logo</div>
              </div>

              <div v-else-if="!logoPreview && props.viewMode === 'view'" class="no-image">
                <FileImageOutlined style="font-size: 32px; color: #d9d9d9" />
                <div style="margin-top: 8px; color: #999">Chưa có logo</div>
              </div>
            </div>
          </a-form-item>
        </a-col>
      </a-row>
    </a-form>

    <a-modal
      v-model:open="previewVisible"
      :footer="null"
      title="Xem logo tổ chức"
      width="600px"
    >
      <img :src="logoPreview" style="width: 100%" alt="Logo preview" />
    </a-modal>
  </oa-drawer>
</template>

<script setup lang="ts">
import { reactive, ref, watch, computed } from "vue";
import { message } from "ant-design-vue";
import {
  PlusOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  FileImageOutlined,
} from "@ant-design/icons-vue";

interface Props {
  visible?: boolean;
  viewMode?: "create" | "view" | "edit";
  selectedRecord?: any;
}

interface CreatePayload {
  orgUnitType: string;
  code: string;
  name: string;
  companyId: number | null;
  companyIdLevel1: string | null;
  address: string | null;
  contactPhone: string;
  headOfUnit: string;
  unitLogo?: string | null;
  province: string | null;
  commune: string | null;
}

interface UpdatePayload {
  orgUnitType: string;
  name: string;
  companyId: number | null;
  companyIdLevel1: string | null;
  address: string | null;
  contactPhone: string;
  headOfUnit: string;
  unitLogo?: string | null;
  status: number;
  province: string | null;
  commune: string | null;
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
  orgUnitType: null as string | null,
  channelIds: [],
  territoryId: null as string | null,
  companyId: null as number | null,
  companyIdLevel1: null as string | null,
  province: null as string | null,
  commune: null as string | null,
  contactPhone: "",
  address: "",
  headOfUnit: "",
  unitLogo: null as string | null,
});

const fileInputRef = ref<HTMLInputElement | null>(null);
const logoPreview = ref<string>("");
const isLogoChanged = ref(false);
const previewVisible = ref(false);
const uploadingFile = ref<File | null>(null);

const formRef = ref();

const locationStore = useLocationStore();
const globalListStore = useGlobalListStore();
const { getCompanies } = useGetCompanies();
const { getChannels } = useGetChannels();
const { getTerritories } = useGetTerritories();
const { createOrgUnit, updateOrgUnit } = useGetOrgUnit();
const { uploadFile, getFileUrl } = useMedia();

const orgUnitTypeOptions = ref<any[]>([]);
const provinces = ref<any[]>([]);
const communes = ref<any[]>([]);
const companies = ref<any[]>([]);
const channels = ref<any[]>([]);
const territories = ref<any[]>([]);

const formRules = {
  code: [{ required: true, message: "Mã tổ chức là bắt buộc", trigger: "blur" }],
  name: [{ required: true, message: "Tên tổ chức là bắt buộc", trigger: "blur" }],
  orgUnitType: [{ required: true, message: "Loại tổ chức là bắt buộc", trigger: "blur" }],
};

const parentCompanyOptions = [
  { label: "TASCO +", value: "TASCO +" },
  { label: "VETC", value: "VETC" },
  { label: "SAVICO", value: "SAVICO" },
  { label: "TASCO AUTO", value: "TASCO AUTO" },
  { label: "VOLVO +", value: "VOLVO +" },
  { label: "CARPLA", value: "CARPLA" },
  { label: "ICAGO", value: "ICAGO" },
  { label: "TASCO INSURANCE", value: "TASCO INSURANCE" },
  { label: "TASCO LAND +", value: "TASCO LAND +" },
  { label: "DNP", value: "DNP" },
  { label: "DNP HAWACO", value: "DNP HAWACO" },
  { label: "TANPHU", value: "TANPHU" },
  { label: "DNPW & ENERGY", value: "DNPW & ENERGY" },
  { label: "CMC", value: "CMC" },
  { label: "TNG", value: "TNG" },
  { label: "TLG", value: "TLG" },
  { label: "JVC", value: "JVC" },
];

const loadGlobal = async () => {
  orgUnitTypeOptions.value = await globalListStore.getGlobalItemByCode(
    "OAP_ORG_UNIT_TYPE"
  );
};

const loadProvinces = async () => {
  await locationStore.fetchProvinces();
  provinces.value = locationStore.provinces || [];
};

const loadCompanies = async () => {
  const result = await getCompanies({
    page: 0,
    size: 100000,
  });
  if (result.value?.content) {
    companies.value = result.value.content || [];
  }
};

const loadChannels = async () => {
  const result = await getChannels({
    page: 0,
    size: 100000,
  });
  if (result.value?.content) {
    channels.value = result.value.content || [];
  }
};

const loadTerritories = async () => {
  const result = await getTerritories({
    page: 0,
    size: 100000,
    _t: Date.now(),
  });
  if (result.value?.content) {
    territories.value = result.value.content || [];
  }
};

const handleProvinceChange = async (provinceId: any) => {
  formData.commune = null;
  if (provinceId) {
    await locationStore.fetchCommune(provinceId);
    communes.value = locationStore.communes || [];
  } else {
    communes.value = [];
  }
};

loadProvinces();
loadCompanies();
loadChannels();
loadTerritories();
loadGlobal();

const triggerFileInput = () => {
  console.log("Triggering file input", fileInputRef.value);
  if (fileInputRef.value) {
    fileInputRef.value.click();
  }
};

const handleFileChange = async (event: Event) => {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0];

  console.log("File selected:", file);

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    message.error("Chỉ được tải lên file ảnh!");
    target.value = "";
    return;
  }

  if (file.size / 1024 / 1024 > 5) {
    message.error("Kích thước ảnh phải nhỏ hơn 5MB!");
    target.value = "";
    return;
  }

  message.loading({ content: "Đang tải lên...", key: "uploadLogo" });

  const reader = new FileReader();
  reader.onload = (e) => {
    logoPreview.value = e.target?.result as string;
  };
  reader.readAsDataURL(file);

  const formDataFile = new FormData();
  formDataFile.append("file", file);

  try {
    const res = await uploadFile(formDataFile);
    const fileId = res.value?.fileId;

    if (fileId) {
      formData.unitLogo = fileId;
      isLogoChanged.value = true;
      uploadingFile.value = file;
      message.success({
        content: "Tải logo thành công!",
        key: "uploadLogo",
        duration: 2,
      });
    } else {
      throw new Error("Không nhận được fileId");
    }
  } catch (err: any) {
    message.error({
      content: "Tải ảnh thất bại: " + (err.message || ""),
      key: "uploadLogo",
    });
    logoPreview.value = "";
    formData.unitLogo = null;
  }

  target.value = "";
};

const handleViewImage = () => {
  previewVisible.value = true;
};

const handleChangeImage = () => {
  console.log("Change image clicked");
  triggerFileInput();
};

const handleDeleteImage = () => {
  logoPreview.value = "";
  formData.unitLogo = null;
  isLogoChanged.value = true;
  uploadingFile.value = null;
  message.success("Đã xóa logo!");
};

const handleClose = () => {
  formRef.value?.resetFields();
  logoPreview.value = "";
  isLogoChanged.value = false;
  uploadingFile.value = null;
  previewVisible.value = false;
  emit("close");
};

const mapFormDataToPayload = () => {
  const companyIdValue = formData.companyId !== null ? Number(formData.companyId) : null;

  const basePayload = {
    orgUnitType: formData.orgUnitType || "",
    name: formData.name,
    companyId: companyIdValue,
    channelIds: formData.channelIds || [],
    territoryId: formData.territoryId || null,
    companyIdLevel1: formData.companyIdLevel1 || null,
    address: formData.address || null,
    contactPhone: formData.contactPhone,
    headOfUnit: formData.headOfUnit,
    unitLogo: formData.unitLogo,
    province: formData.province || null,
    commune: formData.commune || null,
  };

  if (props.viewMode === "create") {
    return {
      ...basePayload,
      code: formData.code,
    } as CreatePayload;
  } else if (props.viewMode === "edit") {
    const statusValue = props.selectedRecord?.status
      ? Number(props.selectedRecord.status)
      : 1;
    return {
      ...basePayload,
      status: statusValue,
    } as UpdatePayload;
  }
  return null;
};

const handleSubmit = async () => {
  await formRef.value.validate();
  const payload = mapFormDataToPayload();

  if (!payload) {
    message.error("Lỗi: Không thể tạo payload cho API.");
    return;
  }

  try {
    if (props.viewMode === "create") {
      const result = await createOrgUnit(payload as CreatePayload);
      if (result.value) {
        message.success("Thêm mới tổ chức thành công!");
        emit("success");
        handleClose();
      }
    } else if (props.viewMode === "edit") {
      const orgUnitId = props.selectedRecord?.id;
      const result = await updateOrgUnit(orgUnitId, payload as UpdatePayload);
      if (result.value) {
        const successMsg = isLogoChanged.value
          ? "Cập nhật tổ chức và logo thành công!"
          : "Cập nhật tổ chức thành công!";
        message.success(successMsg);
        emit("success");
        handleClose();
      }
    }
  } catch (error: any) {
    message.error(error?.message || "Đã xảy ra lỗi. Vui lòng thử lại sau!");
  }
};

const handleEdit = () => {
  emit("changeMode", "edit");
};

watch(
  () => props.visible,
  async (newVal) => {
    if (newVal) {
      isLogoChanged.value = false;
      uploadingFile.value = null;

      if (props.viewMode === "view" || props.viewMode === "edit") {
        Object.assign(formData, {
          code: props.selectedRecord.code || "",
          name: props.selectedRecord.name || "",
          orgUnitType: props.selectedRecord.orgUnitType || null,
          channelIds: props.selectedRecord?.channels.map((c: any) => c.channelId) || [],
          territoryId: props.selectedRecord?.territory?.id || null,
          companyId: props.selectedRecord?.company?.companyId || null,
          companyIdLevel1: props.selectedRecord.companyIdLevel1 || null,
          province: props.selectedRecord.province || null,
          commune: props.selectedRecord.commune || null,
          contactPhone: props.selectedRecord.contactPhone || "",
          address: props.selectedRecord.address || "",
          headOfUnit: props.selectedRecord.headOfUnit || "",
          unitLogo: props.selectedRecord.unitLogo || null,
        });

        if (formData.province) {
          await locationStore.fetchCommune(formData.province);
          communes.value = locationStore.communes || [];
        }

        logoPreview.value = "";
        if (formData.unitLogo) {
          try {
            const res = await getFileUrl(formData.unitLogo);
            const fileUrl = res.value?.fileUrl;
            if (fileUrl) {
              logoPreview.value = fileUrl;
            }
          } catch (error) {
            message.error("Không thể tải hình ảnh logo.");
          }
        }
      }
    } else {
      Object.assign(formData, {
        code: "",
        name: "",
        orgUnitType: null,
        channelIds: [],
        territoryId: null,
        companyId: null,
        companyIdLevel1: null,
        province: null,
        commune: null,
        contactPhone: "",
        address: "",
        headOfUnit: "",
        unitLogo: null,
      });
      communes.value = [];
      logoPreview.value = "";
      isLogoChanged.value = false;
      uploadingFile.value = null;
      previewVisible.value = false;
    }
  }
);
</script>

<style scoped>
.image-upload-wrapper {
  width: 104px;
  height: 104px;
  border: 1px dashed #d9d9d9;
  border-radius: 8px;
  overflow: hidden;
  position: relative;
}

.image-preview-container {
  width: 100%;
  height: 100%;
  position: relative;
  cursor: pointer;
}

.preview-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.image-actions {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  gap: 4px;
  padding: 4px;
  opacity: 0;
  transition: opacity 0.3s;
}

.image-preview-container:hover .image-actions {
  opacity: 1;
}

.action-btn {
  color: white !important;
  padding: 4px 8px;
  height: auto;
}

.action-btn:hover {
  color: #1890ff !important;
  background: rgba(255, 255, 255, 0.2) !important;
}

.upload-area {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
}

.upload-area:hover {
  border-color: #1890ff;
  background-color: #fafafa;
}

.no-image {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: #fafafa;
}

.view-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s;
  cursor: pointer;
}

.image-preview-container:hover .view-overlay {
  opacity: 1;
}
</style>
