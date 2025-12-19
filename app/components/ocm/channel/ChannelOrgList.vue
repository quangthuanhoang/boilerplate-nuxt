<template>
  <oa-table
    table-key="cmOrgList"
    title="Danh sách tổ chức thuộc kênh bán lẻ"
    :export-data="channels"
    :export-file-name="'Danh-sach-to-chuc-thuoc-kenh-ban-le.xlsx'"
    :export-sheet-name="'Danh-sách'"
    :filter-width="660"
    :filter-data="searchForm"
    :is-show-filter="false"
    @refresh="getData"
    @search="handleSearch"
  >
    <template #actions>
      <a-button
        type="primary"
        class="flex! justify-center items-center!"
        @click="handleAdd"
      >
        Gán tổ chức
      </a-button>
    </template>

    <a-table
      :columns="columnsChannelOrg"
      :data-source="channels"
      :loading="loading"
      :pagination="false"
      :bordered="true"
      :scroll="{ x: 1000 }"
      :row-class-name="rowClassName"
      :custom-row="customRow"
    >
      <template #bodyCell="{ column, record, index }">
        <template v-if="column.key === 'index'">
          {{ (pagination.current - 1) * pagination.pageSize + index + 1 }}
        </template>

        <template v-if="column.key === 'status'">
          <a-tooltip
            :title="record.status === 1 ? 'Hoạt động' : 'Không hoạt động'"
            class="w-full flex! justify-center items-center"
          >
            <IconCircleCheck v-if="record.status === 1" size="18" color="green" />
            <IconCircleDashedX v-else color="red" size="18" />
          </a-tooltip>
        </template>

        <template v-if="column.key === 'orgUnitType'">
          {{ getOrgUnitTypeName(record?.orgUnitType) }}
        </template>

        <template v-if="column.key === 'province'">
          {{ getProvinceName(record?.province) }}
        </template>

        <template v-if="column.key === 'updatedAt'">
          {{ formatDate(record.updatedAt) }}
        </template>

        <template v-if="column.key === 'action'">
          <a-dropdown :trigger="['click', 'hover']">
            <a-tooltip title="Hành động">
              <IconDotsVertical size="18" class="cursor-pointer" />
            </a-tooltip>
            <template #overlay>
              <a-menu>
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
    <assignment
      :selected-record="selectedRecord"
      :visible="visible"
      @close="handleClose"
      @success="handleSuccess"
    />
  </oa-table>
</template>

<script setup lang="ts">
import { ref, reactive } from "vue";
import {
  IconCircleCheck,
  IconCircleDashedX,
  IconTrashX,
  IconDotsVertical,
} from "@tabler/icons-vue";
import { message } from "ant-design-vue";
import { columnsChannelOrg } from "./columns";
import Assignment from "./Assignment.vue";
import dayjs from "dayjs";

interface Props {
  channelId?: number;
}

const props = withDefaults(defineProps<Props>(), {
  channelId: 0,
});

const locationStore = useLocationStore();
const globalListStore = useGlobalListStore();
const { unassignChannel, getChannelOrgUnitAssignment } = useGetChannels();

const channels = ref<any[]>([]);
const loading = ref(false);

const visible = ref(false);
const selectedRecord = ref({});
const selectedRowId = ref<number | null>(null);
const orgUnitTypeOptions = ref<any[]>([]);
const provinces = ref<any[]>([]);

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

let searchForm = reactive({
  quicksearch: "",
});

const getData = async () => {
  loading.value = true;

  try {
    const result = await getChannelOrgUnitAssignment(props.channelId);

    if (result.value) {
      channels.value =
        result.value.map((item: any) => ({
          ...item,
          orgUnitId: item.orgUnit?.id,
          name: item.orgUnit?.name,
          orgUnitType: item.orgUnit?.orgUnitType,
          address: item.orgUnit?.address,
          province: item.orgUnit?.province,
          headOfUnit: item.orgUnit?.headOfUnit,

          status: Number(item.orgUnit?.status),
        })) || [];
    }
  } catch (error: any) {
    message.error(error?.message);
  } finally {
    loading.value = false;
  }
};

const loadGlobal = async () => {
  orgUnitTypeOptions.value = await globalListStore.getGlobalItemByCode(
    "OAP_ORG_UNIT_TYPE"
  );
};

const loadProvinces = async () => {
  await locationStore.fetchProvinces();
  provinces.value = locationStore.provinces || [];
};

getData();
loadGlobal();
loadProvinces();

const handleSearch = (value: string) => {
  searchForm.quicksearch = value;

  getData();
};

const handleAdd = () => {
  visible.value = true;
  selectedRecord.value = {
    channelId: props.channelId,
  };
};

const handleDelete = async (record: any) => {
  try {
    loading.value = true;
    await unassignChannel(record?.assignmentId, {
      refId: [record.orgUnit?.id],
      scopeType: "OrgUnit",
    });
    message.success("Bỏ gán tổ chức thành công!");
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

const handleSuccess = async () => {
  visible.value = false;
  await getData();
};

const formatDate = (dateString: string) => {
  if (!dateString) return "-";
  return dayjs(dateString).format("DD/MM/YYYY HH:mm");
};

const getOrgUnitTypeName = (type: string) => {
  return orgUnitTypeOptions.value?.find((t) => t.code === type)?.name || "";
};

const getProvinceName = (code: string) => {
  return provinces.value?.find((p) => p.areaCode === code)?.name || "";
};

const customRow = (record: any) => {
  return {
    onClick: () => {
      const id = record?.id || record?.assignmentId;
      selectedRowId.value = id;
    },
  };
};

const rowClassName = (record: any) => {
  const id = record?.id || record?.assignmentId;
  return id === selectedRowId.value ? "bg-primary-50 cursor-pointer" : "cursor-pointer";
};

watch(
  () => props.channelId,
  () => getData()
);
</script>

<style scoped>
:deep(.ant-table-row-selected),
:deep(.bg-primary-50) td {
  background-color: #e6f4ff !important;
}
</style>
