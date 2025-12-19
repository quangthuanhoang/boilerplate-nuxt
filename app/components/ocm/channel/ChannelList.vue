<template>
  <oa-table
    table-key="cmList"
    title=""
    :export-data="channels"
    :export-file-name="'Danh-sach-kenh-ban.xlsx'"
    :export-sheet-name="'Danh-sách'"
    :filter-width="660"
    :filter-data="searchForm"
    @refresh="getData"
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
            <a-form-item label="Mã kênh bán">
              <a-input
                v-model:value="searchForm.code"
                placeholder="Nhập mã kênh bán"
                allow-clear
              />
            </a-form-item>
          </a-col>

          <a-col :xs="24" :sm="24" :md="12" :lg="12">
            <a-form-item label="Tên kênh bán">
              <a-input
                v-model:value="searchForm.name"
                placeholder="Nhập tên kênh bán"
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
            <a-form-item label="Mô tả">
              <a-input
                v-model:value="searchForm.description"
                placeholder="Nhập mô tả"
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
      :data-source="channels"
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

        <template v-if="column.key === 'description'">
          <a-tooltip placement="bottomRight" :title="record.description">
            <span class="w-[280px] truncate block">{{ record.description }}</span>
          </a-tooltip>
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
    <create-channel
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
import CreateChannel from "./CreateChannel.vue";
import dayjs, { type Dayjs } from 'dayjs';

const { getChannels, deleteChannel, getChannelById } = useGetChannels();

const emit = defineEmits(['change-channel-id'])

const channels = ref<any[]>([]);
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
  description: "",
  status: 1,
  dateRange: undefined as [Dayjs, Dayjs] | undefined,
  updatedBy: "",
  quicksearch: "",
});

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
      params.createdFrom = dayjs(searchForm.dateRange[0]).startOf('day').format('YYYY-MM-DDTHH:mm:ss');
      params.createdTo = dayjs(searchForm.dateRange[1]).endOf('day').format('YYYY-MM-DDTHH:mm:ss');
    }
    delete params.dateRange;

    Object.keys(params).forEach((key) => {
      if (
        params[key] === null ||
        params[key] === undefined ||
        params[key] === ""
      ) {
        delete params[key];
      }
    });

    const result = await getChannels(params);

    if (result.value && result.value.content) {
      channels.value = result.value.content || [];
      pagination.value.total = result?.value?.totalElements || 0;

       if (channels.value.length > 0) {
        const firstRecord = channels.value[0];
        const firstId = firstRecord.id || firstRecord.channelId;
        selectedRowId.value = firstId;
        emit('change-channel-id', firstId);
      } else {
        selectedRowId.value = null;
        emit('change-channel-id', 0);
      }
    }
  } catch (error: any) {
    message.error(error?.message);
  } finally {
    loading.value = false;
  }
};

getData();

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
    const res = await getChannelById(record?.channelId);
    visible.value = true;
    selectedRecord.value = { ...(res.value || record) };
    viewMode.value = "view";
  } catch (error: any) {
    message.error(error?.message);
  }
};

const handleEdit = async (record: any) => {
  try {
    const res = await getChannelById(record?.channelId);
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
    await deleteChannel(record?.channelId);
    message.success("Xóa kênh bán thành công!");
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

const customRow = (record: any) => {
  return {
    onClick: () => {
      const id = record?.id || record?.channelId;
      selectedRowId.value = id;
      emit('change-channel-id', id);
    },
  };
};

const rowClassName = (record: any) => {
  const id = record?.id || record?.channelId;
  return id === selectedRowId.value ? 'bg-primary-50 cursor-pointer' : 'cursor-pointer';
};

const formatDate = (dateString: string) => {
  if (!dateString) return "-";
  return dayjs(dateString).format("DD/MM/YYYY HH:mm");
};
</script>

<style scoped>
:deep(.ant-table-row-selected),
:deep(.bg-primary-50) td {
  background-color: #E6F4FF !important;
}
</style>
