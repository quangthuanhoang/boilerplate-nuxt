<template>
  <oa-table
    table-key="orgUnitList"
    title="Danh sách tổ chức"
    :export-data="orgUnitLs"
    :export-file-name="'Danh-sach-to-chuc.xlsx'"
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
          <IconPlus size="16" />
          <div>Thêm mới</div>
        </div>
      </a-button>
    </template>

    <template #filterForm>
      <a-form :model="searchForm" layout="vertical" class="space-y-4">
        <a-row :gutter="16">
          <a-col :xs="24" :sm="24" :md="12" :lg="12">
            <a-form-item label="Mã tổ chức">
              <a-input v-model:value="searchForm.code" placeholder="Nhập mã tổ chức" />
            </a-form-item>
          </a-col>

          <a-col :xs="24" :sm="24" :md="12" :lg="12">
            <a-form-item label="Tên tổ chức">
              <a-input v-model:value="searchForm.name" placeholder="Nhập tên tổ chức" />
            </a-form-item>
          </a-col>

          <a-col :xs="24" :sm="24" :md="12" :lg="12">
            <a-form-item label="Loại tổ chức">
              <a-select
                v-model:value="searchForm.orgUnitType"
                :options="orgUnitTypeOptions"
                :field-names="{ label: 'name', value: 'value' }"
                placeholder="Chọn loại tổ chức"
                allow-clear
              />
            </a-form-item>
          </a-col>

          <a-col :xs="24" :sm="24" :md="12" :lg="12">
            <a-form-item label="Lãnh đạo tổ chức">
              <a-input
                v-model:value="searchForm.headOfUnit"
                placeholder="Nhập lãnh đạo tổ chức"
              />
            </a-form-item>
          </a-col>

          <a-col :xs="24" :sm="24" :md="12" :lg="12">
            <a-form-item label="Kênh">
              <a-select
                v-model:value="searchForm.channelId"
                :field-names="{ label: 'name', value: 'channelId' }"
                :options="channels"
                placeholder="Chọn kênh"
                allow-clear
              />
            </a-form-item>
          </a-col>

          <a-col :xs="24" :sm="24" :md="12" :lg="12">
            <a-form-item label="Vùng">
              <a-select
                v-model:value="searchForm.territoryId"
                :options="territories"
                :field-names="{ label: 'name', value: 'id' }"
                placeholder="Chọn vùng"
                allow-clear
              />
            </a-form-item>
          </a-col>

          <a-col :xs="24" :sm="24" :md="12" :lg="12">
            <a-form-item label="Công ty">
              <a-select
                v-model:value="searchForm.companyId"
                :options="companies"
                :field-names="{ label: 'companyName', value: 'companyId' }"
                placeholder="Chọn công ty"
                allow-clear
              />
            </a-form-item>
          </a-col>

          <a-col :xs="24" :sm="24" :md="12" :lg="12">
            <a-form-item label="Công ty cấp 1">
              <a-select
                v-model:value="searchForm.companyIdLevel1"
                :options="parentCompanyOptions"
                placeholder="Chọn công ty cấp 1"
                allow-clear
              />
            </a-form-item>
          </a-col>

          <a-col :xs="24" :sm="24" :md="12" :lg="12">
            <a-form-item label="Tỉnh/ Thành phố">
              <a-select
                v-model:value="searchForm.province"
                :options="provinces"
                :field-names="{ label: 'name', value: 'areaCode' }"
                placeholder="Chọn tỉnh/thành phố"
                allow-clear
                @change="handleProvinceChange"
              />
            </a-form-item>
          </a-col>

          <a-col :xs="24" :sm="24" :md="12" :lg="12">
            <a-form-item label="Xã/ Phường">
              <a-select
                v-model:value="searchForm.commune"
                :options="communes"
                :field-names="{ label: 'name', value: 'areaCode' }"
                placeholder="Chọn xã/phường"
                :disabled="!searchForm.province"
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
            <a-form-item label="SĐT liên hệ">
              <a-input
                v-model:value="searchForm.contactPhone"
                placeholder="Nhập SĐT liên hệ"
              />
            </a-form-item>
          </a-col>

          <a-col :xs="24" :sm="24" :md="12" :lg="12">
            <a-form-item label="Ngày cập nhật">
              <a-range-picker
                v-model:value="searchForm.dateRange"
                format="DD/MM/YYYY"
                class="w-full"
                allow-clear
              />
            </a-form-item>
          </a-col>

          <a-col :xs="24" :sm="24" :md="12" :lg="12">
            <a-form-item label="Người cập nhật">
              <a-input
                v-model:value="searchForm.updatedBy"
                placeholder="Nhập người cập nhật"
              />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </template>

    <a-table
      :columns="columns"
      :data-source="orgUnitLs"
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
          <a-tooltip
            :title="record.status === '1' ? 'Hoạt động' : 'Không hoạt động'"
            class="w-full flex! justify-center items-center"
          >
            <IconCircleCheck v-if="record.status === '1'" size="18" color="green" />
            <IconCircleDashedX v-else color="red" size="18" />
          </a-tooltip>
        </template>

        <template v-if="column.key === 'channels'">
          <div v-if="record.channels && record.channels.length > 0">
            <template v-if="record.channels.length === 1">
              <a-tooltip placement="topLeft">
                <template #title>
                  <div class="space-y-1">
                    {{ record.channels[0].name }}
                  </div>
                </template>
                <div class="text-xs flex gap-1 cursor-help">
                  <span class="w-[220px] truncate block">
                    {{ record.channels[0].name }}
                  </span>
                </div>
              </a-tooltip>
            </template>

            <template v-else>
              <a-tooltip placement="topLeft">
                <template #title>
                  <div class="space-y-1">
                    <div
                      v-for="channel in record.channels"
                      :key="channel.channelId"
                      class="text-xs"
                    >
                      {{ channel.name }}
                    </div>
                  </div>
                </template>
                <div class="text-xs flex gap-1 cursor-help">
                  <span class="w-[220px] truncate block">
                    {{ record.channels[0].name }}
                  </span>
                  <span class="text-red-600 ml-1"
                    >(+{{ record.channels.length - 1 }})</span
                  >
                </div>
              </a-tooltip>
            </template>
          </div>
          <span v-else></span>
        </template>

        <template v-if="column.key === 'territory'">
          {{ record.territory?.name }}
        </template>

        <template v-if="column.key === 'orgUnitType'">
          {{ getOrgUnitTypeName(record?.orgUnitType) }}
        </template>

        <template v-if="column.key === 'province'">
          {{ getProvinceName(record?.province) }}
        </template>

        <template v-if="column.key === 'company'">
          {{ record.company?.companyName }}
        </template>

        <template v-if="column.key === 'updatedAt'">
          {{ formatDate(record.updatedAt) }}
        </template>

        <template v-if="column.key === 'createdAt'">
          {{ formatDate(record.createdAt) }}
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
                    <IconEye size="16" />
                    <span>Chi tiết</span>
                  </div>
                </a-menu-item>
                <a-menu-item key="edit" @click="handleEdit(record)">
                  <div class="flex items-center gap-2">
                    <IconEdit size="16" />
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
                      <IconTrashX size="16" />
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
    <create-org-unit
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
import { columns } from "./columns";
import CreateOrgUnit from "./CreateOrgUnit.vue";
import dayjs, {type Dayjs} from 'dayjs';

const locationStore = useLocationStore();
const globalListStore = useGlobalListStore();
const { getCompanies } = useGetCompanies();
const { getChannels } = useGetChannels();
const { getTerritories } = useGetTerritories();
const { getOrgUnit, deleteOrgUnit, getOrgUnitById } = useGetOrgUnit();

const orgUnitLs = ref([]);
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
  code: "",
  name: "",
  orgUnitType: null,
  channelId: null,
  companyIdLevel1: null,
  territoryId: null,
  companyId: null,
  province: null,
  commune: null,
  status: 1,
  dateRange: undefined as [Dayjs, Dayjs] | undefined,
  headOfUnit: "",
  contactPhone: "",
  updatedBy: "",
  quicksearch: "",
});

const orgUnitTypeOptions = ref<any[]>([]);
const provinces = ref<any[]>([]);
const communes = ref<any[]>([]);
const companies = ref<any[]>([]);
const channels = ref<any[]>([]);
const territories = ref<any[]>([]);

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
  orgUnitTypeOptions.value = await globalListStore.getGlobalItemByCode('OAP_ORG_UNIT_TYPE')
}

const loadProvinces = async () => {
  await locationStore.fetchProvinces();
  provinces.value = locationStore.provinces || []
};

const loadCompanies = async () => {
  const result = await getCompanies({
    page: 0,
    size: 100000,
    _t: Date.now(),
  });
  if (result.value?.content) {
    companies.value = result.value.content || [];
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

const loadChannels = async () => {
  const result = await getChannels({
    page: 0,
    size: 100000,
    _t: Date.now(),
  });
  if (result.value?.content) {
    channels.value = result.value.content || [];
  }
};

const handleProvinceChange = async (provinceId: any) => {
  searchForm.commune = null;
  if (provinceId) {
    await locationStore.fetchCommune(provinceId);
    communes.value = locationStore.communes || []
  }
};

const getData = async () => {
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
    const result = await getOrgUnit(params);

    if (result.value && result.value.content) {
      orgUnitLs.value = result.value.content || [];
      pagination.value.total = result?.value?.totalElements || 0;
    }
  } catch (error: any) {
    message.error(error?.message);
  } finally {
    loading.value = false;
  }
};

getData();
loadProvinces();
loadCompanies();
loadChannels();
loadTerritories();
loadGlobal();

const handleReload = async () => {
  await getData();
};

const handleTableChange = (p: any) => {
  if (p.current >= 1) {
    pagination.value = { ...pagination.value, ...p };
    getData();
  }
};

const handleSearch = (value: string) => {
  searchForm.quicksearch = value;
  pagination.value.current = 1;
  getData();
};

const handleFilter = (value: any) => {
  Object.assign(searchForm, value);
  pagination.value.current = 1;
  getData();
};

const handleAdd = () => {
  visible.value = true;
  selectedRecord.value = {};
  viewMode.value = "create";
};

const handleDetail = async (record: any) => {
  try {
    const res = await getOrgUnitById(record?.id);
    visible.value = true;
    selectedRecord.value = { ...(res.value || record) };
    viewMode.value = "view";
  } catch (error: any) {
    message.error(error?.message);
  }
};

const handleEdit = async (record: any) => {
  try {
    const res = await getOrgUnitById(record?.id);
    visible.value = true;
    selectedRecord.value = { ...(res.value || record) };
    viewMode.value = "edit";
  } catch (error: any) {
    message.error(error?.message);
  }
};

const handleDelete = async (record: any) => {
  try {
    loading.value = true;
    await deleteOrgUnit(record?.id);
    message.success("Xóa tổ chức thành công!");
    await getData();
  } catch (error: any) {
    message.error(error?.message);
  } finally {
    loading.value = false;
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
  await getData();
};

const formatDate = (dateString: string) => {
  if (!dateString) return "-";
  return dayjs(dateString).format("DD/MM/YYYY HH:mm");
};

const getOrgUnitTypeName = (type: string) => {
  return orgUnitTypeOptions.value?.find(t => t.code === type)?.name || ""
}

const getProvinceName = (code: string) => {
  return provinces.value?.find(p => p.areaCode === code)?.name || ""
}

const customRow = (record: any) => {
  return {
    onClick: () => {
      const id = record?.id
      selectedRowId.value = id;
    },
  };
};

const rowClassName = (record: any) => {
  const id = record?.id;
  return id === selectedRowId.value ? 'bg-primary-50 cursor-pointer' : 'cursor-pointer';
};

const getMaxChannel = (channels: any[]) => {
  if (!channels || channels.length === 0) return {};
  return channels.reduce((max, channel) => (channel.percentage > max.percentage ? channel : max));
};
</script>

<style scoped>
:deep(.ant-table-row-selected),
:deep(.bg-primary-50) td {
  background-color: #e6f4ff !important;
}
</style>
