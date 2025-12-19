<template>
  <oa-table
    table-key="companyList"
    title="Danh sách công ty"
    :export-data="companies"
    :export-file-name="'Danh-sach-cong-ty.xlsx'"
    :export-sheet-name="'Danh-sách'"
    :filter-width="660"
    :filter-data="searchForm"
    @refresh="handleReload"
    @search="handleSearch"
    @change-filter="handleFilter"
  >
    <template #actions>
      <a-button
        type="primary"
        class="flex! justify-center items-center!"
        @click="handleAdd"
      >
        <div class="flex items-center gap-2">
          <IconPlus size="16"/>
          <div>Thêm mới</div>
        </div>

      </a-button>
    </template>
    <template #filterForm>
      <a-form :model="searchForm" layout="vertical" class="space-y-4">
        <a-row :gutter="16">
          <a-col :xs="24" :sm="24" :md="12" :lg="12">
            <a-form-item label="Mã công ty">
              <a-input
                v-model:value="searchForm.companyCode"
                placeholder="Nhập mã công ty"
                allow-clear
              />
            </a-form-item>
          </a-col>

          <a-col :xs="24" :sm="24" :md="12" :lg="12">
            <a-form-item label="Tên công ty">
              <a-input
                v-model:value="searchForm.companyName"
                placeholder="Nhập tên công ty"
                allow-clear
              />
            </a-form-item>
          </a-col>

          <a-col :xs="24" :sm="24" :md="12" :lg="12">
            <a-form-item label="Số định danh">
              <a-input
                v-model:value="searchForm.companyTaxCode"
                placeholder="Nhập số định danh"
                allow-clear
              />
            </a-form-item>
          </a-col>

          <a-col :xs="24" :sm="24" :md="12" :lg="12">
            <a-form-item label="Trạng thái">
              <a-select
                v-model:value="searchForm.status"
                placeholder="Chọn trạng thái"
                allow-clear
              >
                <a-select-option :value="1">Hoạt động</a-select-option>
                <a-select-option :value="0">Không hoạt động</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>

          <a-col :xs="24" :sm="24" :md="12" :lg="12">
            <a-form-item label="Chủ sở hữu">
              <a-select
                v-model:value="searchForm.investorCompanyId"
                placeholder="Chọn chủ sở hữu"
                allow-clear
                :options="companies"
                :field-names="{ label: 'companyName', value: 'companyId' }"
              />
            </a-form-item>
          </a-col>

          <a-col :xs="24" :sm="24" :md="12" :lg="12">
            <a-form-item label="Tỷ lệ góp vốn">
              <a-input-group compact>
                <a-input
                  class="site-input-split"
                  style="width: 40px; pointer-events: none; background: white"
                  placeholder="Từ"
                  disabled
                />
                <a-input
                  v-model:value="searchForm.fromPercentage"
                  style="width: 85px; text-align: center"
                  placeholder=""
                />
                <a-input
                  class="site-input-split"
                  style="width: 60px; pointer-events: none; background: white"
                  placeholder="Đến"
                  disabled
                />
                <a-input
                  v-model:value="searchForm.toPercentage"
                  class="site-input-right"
                  style="width: 85px; text-align: center"
                  placeholder=""
                />
              </a-input-group>
            </a-form-item>
          </a-col>

          <a-col :xs="24" :sm="24" :md="12" :lg="12">
            <a-form-item label="Người cập nhật">
              <a-input
                v-model:value="searchForm.updatedBy"
                placeholder="Nhập người cập nhật"
                allow-clear
              />
            </a-form-item>
          </a-col>

          <a-col :xs="24" :sm="24" :md="12" :lg="12">
            <a-form-item label="Ngày tạo">
              <a-range-picker
                v-model:value="searchForm.dateRange"
                format="DD/MM/YYYY"
                class="w-full"
                allow-clear
              />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </template>
    <a-table
      :columns="columns"
      :data-source="companies"
      :loading="loading"
      :pagination="pagination"
      :bordered="true"
      :scroll="{ x: 1000 }"
      :row-class-name="rowClassName"
      :custom-row="customRow"
      @change="handleTableChange"
    >
      <template #bodyCell="{ column, record, index }">
        <template v-if="column.key === 'index'">
          {{ (pagination.current - 1) * pagination.pageSize + index + 1 }}
        </template>

        <template v-if="column.key === 'status'">
          <a-tooltip :title="record.status === 1? 'Hoạt động' : 'Không hoạt động'" class="w-full flex! justify-center items-center">
            <IconCircleCheck v-if="record.status === 1" size="18" color="green" />
            <IconCircleDashedX v-else color="red" size="18" />
          </a-tooltip>
        </template>

        <template v-if="column.key === 'updatedAt'">
          {{ formatDate(record.updatedAt) }}
        </template>

        <template v-if="column.key === 'createdAt'">
          {{ formatDate(record.createdAt) }}
        </template>

        <template v-if="column.key === 'companyAddress'">
          <a-tooltip placement="bottomRight" :title="record.companyAddress">
            <span class="w-[220px] truncate block">{{ record.companyAddress }}</span>
          </a-tooltip>
        </template>

        <template v-if="column.key === 'investorStakes'">
          <div v-if="record.investorStakes && record.investorStakes.length > 0">
            <template v-if="record.investorStakes.length === 1">
              <a-tooltip placement="topLeft">
                <template #title>
                  <div class="space-y-1">
                    <div class="text-xs">
                      {{
                        record.investorStakes[0].investorCompany?.companyName ||
                        record.investorStakes[0].investorIndividual?.fullName
                      }}
                      ({{ record.investorStakes[0].percentage }}%)
                    </div>
                  </div>
                </template>
                <div class="text-xs flex gap-1 cursor-help">
                  <span class="w-[220px] truncate block">
                    {{
                      record.investorStakes[0].investorCompany?.companyName ||
                      record.investorStakes[0].investorIndividual?.fullName
                    }}
                  </span>
                  ({{ record.investorStakes[0].percentage }}%)
                </div>
              </a-tooltip>
            </template>

            <template v-else>
              <a-tooltip placement="topLeft">
                <template #title>
                  <div class="space-y-1">
                    <div
                      v-for="stake in record.investorStakes"
                      :key="stake.stakeId"
                      class="text-xs"
                    >
                      {{
                        stake.investorCompany?.companyName ||
                        stake.investorIndividual?.fullName
                      }}
                      ({{ stake.percentage }}%)
                    </div>
                  </div>
                </template>

                <div class="text-xs flex gap-1 cursor-help">
                  <span class="w-[220px] truncate block">
                    {{
                      getMaxStake(record.investorStakes).investorCompany?.companyName ||
                      getMaxStake(record.investorStakes).investorIndividual?.fullName
                    }}
                  </span>
                  ({{ getMaxStake(record.investorStakes).percentage }}%)
                  <span class="text-red-600 ml-1"
                    >(+{{ record.investorStakes.length - 1 }})</span
                  >
                </div>
              </a-tooltip>
            </template>
          </div>
          <span v-else></span>
        </template>

        <template v-if="column.key === 'action'">
          <a-dropdown :trigger="['click', 'hover']">
            <a-tooltip title="Hành động">
              <IconDotsVertical size="18" class="cursor-pointer" />
            </a-tooltip>
            <template #overlay>
              <a-menu>
                <a-menu-item key="view" @click="handleDetail(record)">
                  <div class="flex items-center gap-2">
                    <IconEye size="16"/>
                    <span>Chi tiết</span>
                  </div>
                </a-menu-item>
                <a-menu-item key="edit" @click="handleEdit(record)">
                  <div class="flex items-center gap-2">
                    <IconEdit size="16"/>
                    <span>Sửa</span>
                  </div>
                </a-menu-item>
                <a-menu-divider />
                <a-menu-item key="delete" danger>
                  <a-popconfirm
                    title="Bạn có chắc chắn muốn xóa?"
                    ok-text="Có"
                    cancel-text="Không"
                    @confirm="handleDelete(record)"
                  >
                    <div class="flex items-center gap-2">
                      <IconTrashX size="16"/>
                      <span>Xóa</span>
                    </div>
                  </a-popconfirm>
                </a-menu-item>
              </a-menu>
            </template>
          </a-dropdown>
        </template>
      </template>
    </a-table>
    <create-company
      :view-mode="viewMode"
      :selected-record="selectedRecord"
      :visible="visible"
      @close="handleClose"
      @change-mode="handleChangeMode"
      @success="handleSuccess"
    />
  </oa-table>
</template>

<script setup lang="ts">
import { ref, reactive } from "vue";
import { IconCircleCheck, IconCircleDashedX, IconEye, IconEdit, IconTrashX, IconPlus, IconDotsVertical } from '@tabler/icons-vue'
import { message } from "ant-design-vue";
import { columns } from "../../../components/ocm/company/columns.js";
import CreateCompany from "../../../components/ocm/company/CreateCompany.vue";
import dayjs from "dayjs";

definePageMeta({
  layout: "default",
  middleware: ["authenticated"],
});

useSeoMeta({
  title: "Quản lý công ty",
});

const { getCompanies, deleteCompany, getCompanyById } = useGetCompanies();

const companies = ref([]);
const loading = ref(false);

const visible = ref(false);
const viewMode = ref("view");
const selectedRecord = ref({});
const selectedRowId = ref<number | null>(null);

const pagination = ref({
  page: 0,
  total: 0,
  current: 1,
  pageSize: 25,
  showQuickJumper: false,
  showSizeChanger: true,
  pageSizeOptions: ["10", "25", "50", "100"],
  showTotal: (total: number) => {
    return "Tổng số dòng " + total;
  },
});

const searchForm = reactive({
  companyCode: "",
  companyName: "",
  status: 1,
  investorCompanyId: null,
  companyTaxCode: "",
  createdBy: "",
  fromPercentage: "",
  toPercentage: "",
  dateRange: undefined as [any, any] | undefined,
  quicksearch: "",
});

const loadCompanies = async () => {
  loading.value = true;

  try {
    const params: any = {
      ...searchForm,
      page: pagination.value.current - 1,
      size: pagination.value.pageSize,
      _t: Date.now(),
    };

    if (searchForm.dateRange && searchForm.dateRange.length === 2) {
      params.createdFrom = dayjs(searchForm.dateRange[0])
        .startOf("day")
        .format("YYYY-MM-DDTHH:mm:ss");
      params.createdTo = dayjs(searchForm.dateRange[1])
        .endOf("day")
        .format("YYYY-MM-DDTHH:mm:ss");
    }
    delete params.dateRange;

    Object.keys(params).forEach((key) => {
      if (params[key] === null || params[key] === undefined || params[key] === "") {
        delete params[key];
      }
    });

    const result = await getCompanies(params);

    if (result.value && result.value.content) {
      companies.value = result.value.content || [];
      pagination.value.total = result?.value?.totalElements || 0;
    }
  } catch (error: any) {
    message.error(error?.message);
  } finally {
    loading.value = false;
  }
};

loadCompanies();

const formatDate = (dateString: string) => {
  if (!dateString) return "-";
  return dayjs(dateString).format("DD/MM/YYYY HH:mm");
};

const getMaxStake = (stakes: any[]) => {
  if (!stakes || stakes.length === 0) return {};
  return stakes.reduce((max, stake) => (stake.percentage > max.percentage ? stake : max));
};

const handleTableChange = (p: any) => {
  if (p.current >= 1) {
    pagination.value = { ...pagination.value, ...p };
    loadCompanies();
  }
};

const handleReload = async () => {
  await loadCompanies();
};

const handleSearch = (value: string) => {
  searchForm.quicksearch = value;
  pagination.value.current = 1;
  loadCompanies();
};

const handleFilter = (value: any) => {
  Object.assign(searchForm, value);
  pagination.value.current = 1;
  loadCompanies();
};

const handleAdd = () => {
  visible.value = true;
  selectedRecord.value = {};
  viewMode.value = "create";
};

const handleDetail = async (record: any) => {
  try {
    const res = await getCompanyById(record?.companyId);
    visible.value = true;
    selectedRecord.value = { ...(res.value || record) };
    viewMode.value = "view";
  } catch (error: any) {
    message.error(error?.message);
  }
};

const handleEdit = async (record: any) => {
  try {
    const res = await getCompanyById(record?.companyId);
    visible.value = true;
    selectedRecord.value = { ...(res.value || record) };
    viewMode.value = "edit";
  } catch (error: any) {
    message.error(error?.message);
  }
};

const handleClose = () => {
  visible.value = false;
};

const handleChangeMode = (mode: string) => {
  viewMode.value = mode;
};

const handleSuccess = async () => {
  visible.value = false;
  await loadCompanies();
};

const handleDelete = async (record: any) => {
  try {
    loading.value = true;
    await deleteCompany(record?.companyId);
    message.success("Xóa công ty thành công!");
    await loadCompanies();
  } catch (error: any) {
    message.error(error?.message);
  } finally {
    loading.value = false;
  }
};

const customRow = (record: any) => {
  return {
    onClick: () => {
      const id = record?.id || record?.companyId;
      selectedRowId.value = id;
    },
  };
};

const rowClassName = (record: any) => {
  const id = record?.id || record?.companyId;
  return id === selectedRowId.value ? "bg-primary-50 cursor-pointer" : "cursor-pointer";
};
</script>

<style scoped>
:deep(.ant-table-row-selected),
:deep(.bg-primary-50) td {
  background-color: #e6f4ff !important;
}
</style>
