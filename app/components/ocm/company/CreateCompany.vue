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
          <a-form-item label="Mã công ty" name="companyCode">
            <a-input v-model:value="formData.companyCode" placeholder="Nhập mã công ty" />
          </a-form-item>
        </a-col>
        <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="16">
          <a-form-item label="Tên công ty" name="companyName">
            <a-input
              v-model:value="formData.companyName"
              placeholder="Nhập tên công ty"
            />
          </a-form-item>
        </a-col>
        <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
          <a-form-item label="Địa chỉ">
            <a-input v-model:value="formData.companyAddress" placeholder="Nhập địa chỉ" />
          </a-form-item>
        </a-col>
        <a-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
          <a-form-item label="Mã số thuế">
            <a-input
              v-model:value="formData.companyTaxCode"
              placeholder="Nhập mã số thuế"
            />
          </a-form-item>
        </a-col>
      </a-row>

      <div v-for="(owner, index) in investorStakes" :key="index">
        <a-row :gutter="16" align="middle">
          <a-col :span="24">
            <div class="flex justify-between items-center mb-4">
              <span class="font-bold">Chủ sở hữu {{ index + 1 }}</span>
              <a-button
                v-if="investorStakes.length > 1"
                type="text"
                danger
                size="small"
                @click="removeOwner(index)"
              >
                <DeleteOutlined />
              </a-button>
            </div>
          </a-col>

          <a-col :xs="24" :sm="12" :md="8">
            <a-form-item label="">
              <a-radio-group v-model:value="owner.type" @change="handleTypeChange(index)">
                <a-radio :value="1">Công ty</a-radio>
                <a-radio :value="2">Cá nhân</a-radio>
              </a-radio-group>
            </a-form-item>
          </a-col>
          <a-col :xs="24" :sm="12" :md="8" />
          <a-col :xs="24" :sm="12" :md="8" />

          <a-col :xs="24" :sm="24" :md="8">
            <a-form-item label="Tên chủ sở hữu">
              <a-select
                v-if="owner.type === 1"
                v-model:value="owner.investorCompanyId"
                :options="companiesByReference"
                :field-names="{ label: 'companyName', value: 'companyId' }"
                show-search
                :filter-option="
                  (input, option) =>
                    (option.companyName || '').toLowerCase().includes(input.toLowerCase())
                "
                placeholder="Chọn công ty"
                :status="owner.error ? 'error' : ''"
                @change="onCompanySelect(index, $event)"
              />
              <a-input
                v-else
                v-model:value="owner.fullName"
                placeholder="Nhập tên cá nhân"
                :status="owner.error ? 'error' : ''"
              />
            </a-form-item>
          </a-col>

          <a-col :xs="24" :sm="24" :md="8">
            <a-form-item :label="owner.type === 1 ? 'Mã số thuế' : 'Số định danh'">
              <a-input
                v-if="owner.type === 1"
                v-model:value="owner.displayTaxCode"
                disabled
                placeholder="Tự động hiển thị"
              />
              <a-input
                v-else
                v-model:value="owner.personalTaxCode"
                :placeholder="owner.type === 1 ? 'ĐKKD' : 'Nhập CCCD/ CMT'"
              />
            </a-form-item>
          </a-col>

          <a-col :xs="24" :sm="24" :md="8">
            <a-form-item
              label="Tỷ lệ góp vốn (%)"
              :validate-status="
                owner.error && owner.error.includes('tỷ lệ') ? 'error' : ''
              "
            >
              <a-input-number
                v-model:value="owner.percentage"
                :min="0"
                :max="100"
                :step="0.01"
                :precision="2"
                placeholder="0.00"
                style="width: 100%"
              />
            </a-form-item>
          </a-col>
        </a-row>
      </div>

      <a-row>
        <a-col :span="24">
          <a-form-item label="">
            <!-- <PlusCircleOutlined
              :style="{ color: '#EE0033', fontSize: '20px' }"
              @click="addOwner"
            /> -->
            <a-button
              type="primary"
              :icon="h(PlusCircleOutlined)"
              class="flex! justify-center items-center! text-xl"
              @click="addOwner"
              >Thêm chủ sở hữu</a-button
            >
          </a-form-item>
        </a-col>
      </a-row>
    </a-form>

    <a-form v-else class="flex flex-col gap-4">
      <a-card title="Thông tin công ty">
        <a-form ref="formRef" :model="formData" :rules="formRules">
          <a-row :gutter="16">
            <a-col :span="4" class="font-bold mb-1"> Mã công ty </a-col>
            <a-col :span="20"> {{ formData.companyCode }} </a-col>
            <a-col :span="4" class="font-bold mb-1"> Tên công ty </a-col>
            <a-col :span="20"> {{ formData.companyName }} </a-col>
            <a-col :span="4" class="font-bold mb-1"> Địa chỉ </a-col>
            <a-col :span="20"> {{ formData.companyAddress }} </a-col>
            <a-col :span="4" class="font-bold"> Mã số thuế </a-col>
            <a-col :span="20"> {{ formData.companyTaxCode }} </a-col>
          </a-row>
        </a-form>
      </a-card>

      <a-card
        v-for="(owner, index) in investorStakes"
        :key="index"
        :title="`Chủ sở hữu ${index + 1}`"
      >
        <a-row :gutter="16">
          <a-col :span="5" class="font-bold mb-1"> Loại chủ sở hữu </a-col>
          <a-col :span="19"> {{ owner.type === 1 ? "Công ty" : "Cá nhân" }} </a-col>
          <a-col :span="5" class="font-bold mb-1"> Tên chủ sở hữu </a-col>
          <a-col :span="19">
            {{
              owner.type === 1
                ? companiesByReference.find(
                    (c) => c.companyId === owner.investorCompanyId
                  )?.companyName
                : owner.fullName
            }}
          </a-col>
          <a-col :span="5" class="font-bold mb-1">
            {{ owner.type === 1 ? "Mã số thuế" : "Số định danh" }}
          </a-col>
          <a-col :span="19">
            {{ owner.type === 1 ? owner.displayTaxCode : owner.personalTaxCode }}
          </a-col>
          <a-col :span="5" class="font-bold mb-1"> Tỷ lệ góp vốn </a-col>
          <a-col :span="19"> {{ owner.percentage }}% </a-col>
        </a-row>
      </a-card>
    </a-form>
  </oa-drawer>
</template>

<script setup lang="ts">
import { reactive, ref, watch, computed, nextTick, h } from "vue";
import { PlusCircleOutlined, DeleteOutlined } from "@ant-design/icons-vue";
import { message } from "ant-design-vue";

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
  create: "Thêm mới công ty",
  edit: "Chỉnh sửa công ty",
  view: "Chi tiết công ty",
};

const formRef = ref();
const submitting = ref(false);
const companiesByReference = ref<any[]>([]);

const formData = reactive({
  companyCode: "",
  companyName: "",
  companyAddress: "",
  companyTaxCode: "",
});

const formRules = {
  companyCode: [{ required: true, message: "Mã công ty là bắt buộc", trigger: "blur" }],
  companyName: [{ required: true, message: "Tên công ty là bắt buộc", trigger: "blur" }],
};

interface InvestorState {
  type: 1 | 2;
  investorCompanyId: number | null;
  displayTaxCode: string;
  fullName: string;
  personalTaxCode: string;
  percentage: number | null;
  error: string;
}

const investorStakes = ref<InvestorState[]>([
  {
    type: 1,
    investorCompanyId: null,
    displayTaxCode: "",
    fullName: "",
    personalTaxCode: "",
    percentage: null,
    error: "",
  },
]);

const totalPercentage = computed(() => {
  return investorStakes.value.reduce((sum, o) => sum + (Number(o.percentage) || 0), 0);
});

const { drawerWidth } = useDrawerWidth({
  desktopWidth: "65%",
  mobileWidth: "100%",
});

const { createCompany, updateCompany } = useGetCompanies();
const { getCompaniesByReference } = useGetReference();

const loadCompanies = async () => {
  try {
    const result = await getCompaniesByReference();
    companiesByReference.value = result.value || [];
  } catch (error: any) {
    message.error(error?.message);
  }
};
loadCompanies();

const addOwner = () => {
  if (investorStakes.value.length >= 5) {
    message.warning("Tối đa 5 chủ sở hữu");
    return;
  }
  investorStakes.value.push({
    type: 1,
    investorCompanyId: null,
    displayTaxCode: "",
    fullName: "",
    personalTaxCode: "",
    percentage: null,
    error: "",
  });
};

const removeOwner = (index: number) => {
  investorStakes.value.splice(index, 1);
};

const onCompanySelect = (index: number, companyId: number) => {
  const company = companiesByReference.value.find((c) => c.companyId === companyId);
  if (company) {
    investorStakes.value[index].displayTaxCode = company.companyTaxCode || "";
    investorStakes.value[index].error = "";
  }
};

const handleTypeChange = (index: number) => {
  const item: any = investorStakes.value[index];
  item.error = "";

  const originalItem =
    props.viewMode === "edit" &&
    props.selectedRecord?.investorStakes &&
    props.selectedRecord.investorStakes[index];

  let originalType = null;
  if (originalItem) {
    originalType = originalItem.investorCompany ? 1 : 2;
  }

  if (originalItem && item.type === originalType) {
    if (item.type === 1) {
      item.investorCompanyId = originalItem.investorCompany.companyId;
      item.displayTaxCode = originalItem.investorCompany.companyTaxCode;
      item.fullName = "";
      item.personalTaxCode = "";
    } else {
      item.fullName = originalItem.investorIndividual?.fullName || "";
      item.personalTaxCode =
        originalItem.investorIndividual?.personalTaxCode ||
        originalItem.investorIndividual?.nationalId ||
        "";
      item.investorCompanyId = null;
      item.displayTaxCode = "";
    }
  } else {
    if (item.type === 1) {
      item.fullName = "";
      item.personalTaxCode = "";
    } else {
      item.investorCompanyId = null;
      item.displayTaxCode = "";
    }
  }
};

const validateOnSubmit = () => {
  let isValid = true;
  let errorMessage = "";

  investorStakes.value.forEach((owner) => {
    owner.error = "";
  });

  const companyIds = investorStakes.value
    .filter((o) => o.type === 1 && o.investorCompanyId)
    .map((o) => o.investorCompanyId);

  const duplicateIds = companyIds.filter((id, index) => companyIds.indexOf(id) !== index);

  if (duplicateIds.length > 0) {
    investorStakes.value.forEach((owner) => {
      if (owner.type === 1 && duplicateIds.includes(owner.investorCompanyId)) {
        owner.error = "Công ty này đã được chọn";
        isValid = false;
      }
    });
    errorMessage = "Vui lòng kiểm tra lại thông tin chủ sở hữu";
  }

  investorStakes.value.forEach((owner) => {
    if (owner.type === 1) {
      if (!owner.investorCompanyId) {
        owner.error = "Vui lòng chọn công ty";
        isValid = false;
      }
    } else {
      if (!owner.fullName || !owner.fullName.trim()) {
        owner.error = "Vui lòng nhập tên cá nhân";
        isValid = false;
      }
    }

    if (isValid && (!owner.percentage || owner.percentage <= 0)) {
      owner.error = "Vui lòng nhập tỷ lệ góp vốn";
      isValid = false;
      errorMessage = errorMessage || "Vui lòng nhập tỷ lệ góp vốn";
    }
  });

  if (totalPercentage.value > 100) {
    isValid = false;
    errorMessage = "Tổng tỷ lệ góp vốn không được vượt quá 100%";
  } else if (
    totalPercentage.value < 100 &&
    investorStakes.value.some((o) => o.percentage && o.percentage > 0)
  ) {
    isValid = false;
    errorMessage = "Tổng tỷ lệ sở hữu phải bằng 100%";
  }

  return { isValid, errorMessage };
};

const handleClose = () => {
  formRef.value?.resetFields();
  investorStakes.value = [
    {
      type: 1,
      investorCompanyId: null,
      displayTaxCode: "",
      fullName: "",
      personalTaxCode: "",
      percentage: null,
      error: "",
    },
  ];
  emit("close");
};

const handleSubmit = async () => {
  await formRef.value.validate();
  try {
    const validation = validateOnSubmit();
    if (!validation.isValid) {
      message.error(validation.errorMessage);
      return;
    }

    submitting.value = true;

    const stakesPayload = investorStakes.value.map((o) => {
      if (o.type === 1) {
        return {
          investorCompany: {
            investorCompanyId: o.investorCompanyId,
          },
          investorIndividual: null,
          percentage: o.percentage || 0,
        };
      } else {
        return {
          investorCompanyId: null,
          investorIndividual: {
            fullName: o.fullName,
            nationalId: o.personalTaxCode,
          },
          percentage: o.percentage || 0,
        };
      }
    });

    if (props.viewMode === "create") {
      const res = await createCompany({
        ...formData,
        investorStakes: stakesPayload,
      });
      if (res.value) {
        message.success("Thêm mới công ty thành công!");
        emit("success");
        handleClose();
      }
    } else if (props.viewMode === "edit") {
      const res = await updateCompany(props.selectedRecord?.companyId, {
        ...formData,
        equityStakes: stakesPayload,
      });
      if (res.value) {
        message.success("Cập nhật công ty thành công!");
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
          companyCode: props.selectedRecord.companyCode || "",
          companyName: props.selectedRecord.companyName || "",
          companyAddress: props.selectedRecord.companyAddress || "",
          companyTaxCode: props.selectedRecord.companyTaxCode || "",
        });

        if (props.selectedRecord.investorStakes?.length > 0) {
          investorStakes.value = props.selectedRecord.investorStakes.map((o: any) => {
            const isCompany = !!o.investorCompany;

            return {
              type: isCompany ? 1 : 2,
              investorCompanyId: isCompany ? o.investorCompany.companyId : null,
              displayTaxCode: isCompany ? o.investorCompany.companyTaxCode : "",
              fullName:
                !isCompany && o.investorIndividual ? o.investorIndividual.fullName : "",
              personalTaxCode:
                !isCompany && o.investorIndividual
                  ? o.investorIndividual.personalTaxCode ||
                    o.investorIndividual.nationalId
                  : "",
              percentage: o.percentage || null,
              error: "",
            };
          });
        } else {
          investorStakes.value =
            props.viewMode === "view"
              ? []
              : [
                  {
                    type: 1,
                    investorCompanyId: null,
                    displayTaxCode: "",
                    fullName: "",
                    personalTaxCode: "",
                    percentage: null,
                    error: "",
                  },
                ];
        }
      }
    } else {
      Object.assign(formData, {
        companyCode: "",
        companyName: "",
        companyAddress: "",
        companyTaxCode: "",
      });
      investorStakes.value = [
        {
          type: 1,
          investorCompanyId: null,
          displayTaxCode: "",
          fullName: "",
          personalTaxCode: "",
          percentage: null,
          error: "",
        },
      ];
    }
  }
);
</script>

<style scoped>
.ant-form-item {
  margin-bottom: 16px;
}
</style>
