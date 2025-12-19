<template>
  <oa-table
    table-key="territoryList"
    :filter-width="660"
    :filter-data="searchForm"
    title="Danh sách vùng thị trường"
    @refresh="$emit('reload')"
    @search="$emit('quick-search', $event)"
    @changeFilter="$emit('change-filter', $event)"
  >
    <template #actions>
      <a-button
        type="primary"
        class="flex! justify-center items-center!"
        @click="$emit('add')"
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
            <a-form-item label="Mã vùng">
              <a-input
                v-model:value="searchForm.code"
                placeholder="Nhập mã vùng"
              />
            </a-form-item>
          </a-col>

          <a-col :xs="24" :sm="24" :md="12" :lg="12">
            <a-form-item label="Tên vùng">
              <a-input
                v-model:value="searchForm.name"
                placeholder="Nhập tên vùng"
              />
            </a-form-item>
          </a-col>

          <a-col :xs="24" :sm="24" :md="12" :lg="12">
            <a-form-item label="Cấp vùng">
              <a-select
                v-model:value="searchForm.territoryType"
                placeholder="Chọn cấp vùng"
                allow-clear
              >
                <a-select-option value="REGIONAL_LEVEL">Cấp miền</a-select-option>
                <a-select-option value="PROVINCE_LEVEL">Cấp tỉnh/ TP</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>

          <a-col :xs="24" :sm="24" :md="12" :lg="12">
            <a-form-item label="Kênh bán">
              <a-select
                v-model:value="searchForm.channelId"
                :options="channelOptions"
                placeholder="Chọn kênh bán"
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
                <a-select-option :value="true">Hoạt động</a-select-option>
                <a-select-option :value="false">Không hoạt động</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>

          <a-col :xs="24" :sm="24" :md="12" :lg="12">
            <a-form-item label="Người cập nhật">
              <a-input v-model:value="searchForm.createBy" placeholder="Nhập người cập nhật" />
            </a-form-item>
          </a-col>

          <a-col :xs="24" :sm="24" :md="12" :lg="12">
            <a-form-item label="Ngày cập nhật">
              <a-range-picker
                v-model:value="searchForm.ngayCapNhat"
                format="DD/MM/YYYY"
                class="w-full"
              />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </template>
    <a-table
      :columns="columns"
      :data-source="territories"
      :loading="loading"
      :pagination="pagination"
      :bordered="true"
      :scroll="{ x: 1000 }"
      :custom-row="(record: TerritoryRecord) => ({
        onClick: () => emit('row-click', record),
        style: { cursor: 'pointer' },
      })"
      @change="$emit('table-change', $event)"
      >
      <template #bodyCell="{ column, record, index }">
        <template v-if="column.key === 'index'">
          {{ (pagination.current - 1) * pagination.pageSize + index + 1 }}
        </template>

        <template v-if="column.key === 'name'">
          <a-tooltip :title="record.name" placement="topLeft">
            <div class="truncate max-w-full">
              {{ record.name }}
            </div>
          </a-tooltip>
        </template>

        <template v-if="column.key === 'territoryLevel'">
          <a-tooltip :title="record.territoryLevel" placement="topLeft">
            <div class="truncate max-w-full">
              {{ record.territoryLevel }}
            </div>
          </a-tooltip>
        </template>

        <template v-if="column.key === 'territoryManager'">
          <a-tooltip :title="record.territoryManager" placement="topLeft">
            <div class="truncate max-w-full">
              {{ record.territoryManager }}
            </div>
          </a-tooltip>
        </template>

        <template v-if="column.key === 'updatedBy'">
          <a-tooltip :title="record.updatedBy" placement="topLeft">
            <div class="truncate max-w-full">
              {{ record.updatedBy }}
            </div>
          </a-tooltip>
        </template>

        <template v-if="column.key === 'status'">
          <a-tooltip :title="record.status === true ? 'Hoạt động' : 'Không hoạt động'" class="w-full flex! justify-center items-center">
            <div
              @click.stop="handleToggleStatus(record)"
              class="cursor-pointer inline-block"
            >
              <IconCircleCheck v-if="record.status === true" size="18" color="green" />
              <IconCircleDashedX v-else color="red" size="18" />
            </div>
          </a-tooltip>
        </template>

        <template v-if="column.key === 'channel'">
          <div v-if="record.channels && record.channels.length > 0">
            <template v-if="record.channels.length === 1">
              <a-tooltip :title="record.channels[0].name" placement="topLeft">
                <div class="truncate max-w-full">
                  {{ record.channels[0].name }}
                </div>
              </a-tooltip>
            </template>

            <template v-else>
              <a-tooltip placement="topLeft">
                <template #title>
                  <div class="space-y-1">
                    <div
                      v-for="channel in record.channels"
                      :key="channel.channelId || channel.id"
                    >
                      {{ channel.name }}
                    </div>
                  </div>
                </template>
                <div class="truncate max-w-full">
                  {{ record.channels[0].name }} (+{{ record.channels.length - 1 }})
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
                <a-menu-item key="view" @click="$emit('detail', record)">
                  <div class="flex items-center gap-2">
                    <IconEye size="16"/>
                    <span>Chi tiết</span>
                  </div>
                </a-menu-item>
                <a-menu-item key="edit" @click="$emit('edit', record)">
                  <div class="flex items-center gap-2">
                    <IconEdit size="16"/>
                    <span>Sửa</span>
                  </div>
                </a-menu-item>
                <a-menu-divider />
                <a-menu-item key="delete" danger @click="$emit('delete', record)">
                  <div class="flex items-center gap-2">
                    <IconTrashX size="16"/>
                    <span>Xóa</span>
                  </div>
                </a-menu-item>
              </a-menu>
            </template>
          </a-dropdown>
        </template>
      </template>
    </a-table>
    <a-modal
      :open="deleteConfirmVisible"
      title="Xác nhận xóa"
      centered
      :confirm-loading="deleting"
      ok-text="Có"
      cancel-text="Không"
      @ok="$emit('confirm-delete')"
      @cancel="$emit('close-delete-modal')"
    >
      <p>
        Bạn có chắc chắn muốn xóa vùng thị trường "
        <strong>{{ deleteRecord?.name }}</strong>
        "?
      </p>
    </a-modal>
    <CreateTerritory
      :view-mode="viewMode"
      :selected-record="selectedRecord"
      :visible="visible"
      :submitting="submitting"
      @close="$emit('close')"
      @change-mode="$emit('change-mode', $event)"
      @submit="$emit('submit', $event)"
    />
  </oa-table>
</template>


<script setup lang="ts">
import { message } from 'ant-design-vue'
import { IconPlus, IconTrashX, IconDotsVertical, IconEye, IconEdit, IconCircleDashedX, IconCircleCheck } from '@tabler/icons-vue'
import { ref, onMounted } from 'vue'
import { columns } from './columns'
import CreateTerritory from './CreateTerritory.vue'
import type { TerritoryRecord } from '~/pages/ocm/territory/interface/TerritoryRecord'
import type { Dayjs } from 'dayjs'
import { territoryService } from '~/services/ocm/territoryService'
import { useGetChannels } from '~/composables/ocm/useGetChannels'

interface Props {
  searchForm: {
    id?: string
    code: string
    name: string
    territoryType: string | undefined
    channelId: string | number | undefined
    status: boolean | undefined
    createBy: string
    ngayCapNhat: [Dayjs, Dayjs] | null
  }
  territories: TerritoryRecord[]
  loading: boolean
  pagination: {
    current: number
    pageSize: number
    total: number
    showSizeChanger: boolean
    showTotal: (total: number) => string
  }
  visible: boolean
  viewMode: 'view' | 'create' | 'edit'
  selectedRecord: TerritoryRecord | null
  submitting: boolean
  deleteRecord: TerritoryRecord | null
  deleteConfirmVisible: boolean
  deleting: boolean
}

const props = defineProps<Props>()
const emit = defineEmits<{
  reload: []
  'quick-search': [value: string]
  'change-filter': [value: any]
  add: []
  'row-click': [record: TerritoryRecord]
  'table-change': [p: any]
  detail: [record: TerritoryRecord]
  edit: [record: TerritoryRecord]
  delete: [record: TerritoryRecord]
  'confirm-delete': []
  'close-delete-modal': []
  close: []
  'change-mode': [mode: string]
  submit: [data: any]
}>()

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

onMounted(() => {
  loadChannels();
});

const changeStatus = async (id: string, status: number) => {
  const result = await territoryService.updateTerritoryStatus(id, { status: status })
  return result
}

const handleToggleStatus = async (record: TerritoryRecord) => {
  if (!record.id) {
    message.error('Không tìm thấy ID vùng thị trường')
    return
  }
  try {
    const newStatusBoolean = !record.status
    const newStatus = newStatusBoolean ? 1 : 0
    const id = typeof record.id === 'number' ? String(record.id) : record.id
    await changeStatus(id, newStatus)
    message.success(`Đã ${newStatusBoolean ? 'kích hoạt' : 'vô hiệu hóa'} vùng thị trường thành công`)
    emit('reload')
  } catch (error: any) {
    message.error(error?.message || 'Không thể cập nhật trạng thái')
  }
}
</script>

