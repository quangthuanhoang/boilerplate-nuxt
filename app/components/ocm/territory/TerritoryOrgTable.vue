<template>
  <a-table
    :columns="columnsTerritoryOrg"
    :data-source="territoryOrgs"
    :loading="loading"
    :pagination="pagination"
    :bordered="true"
    :scroll="{ x: 1000 }"
    @change="$emit('table-change', $event)"
  >
    <template #bodyCell="{ column, record, index }">
      <template v-if="column.key === 'index'">
        {{ (pagination.current - 1) * pagination.pageSize + index + 1 }}
      </template>

      <template v-if="column.key === 'status'">
        <a-tooltip :title="record.status === true ? 'Hoạt động' : 'Không hoạt động'" class="w-full flex! justify-center items-center">
          <div
            @click.stop="$emit('toggle-status', record)"
            class="cursor-pointer inline-block"
          >
            <IconCircleCheck v-if="record.status === true" size="18" color="green" />
            <IconCircleDashedX v-else color="red" size="18" />
          </div>
        </a-tooltip>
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
              <a-menu-divider />
              <a-menu-item key="delete" danger @click="$emit('delete', record)">
                <div class="flex items-center gap-2">
                  <IconTrashX size="16"/>
                  <span>Bỏ gán</span>
                </div>
              </a-menu-item>
            </a-menu>
          </template>
        </a-dropdown>
      </template>
    </template>
  </a-table>
</template>

<script setup lang="ts">
import { IconDotsVertical, IconTrashX, IconCircleDashedX, IconCircleCheck } from '@tabler/icons-vue'
import { columnsTerritoryOrg } from './columns'
import dayjs from 'dayjs'

interface Props {
  territoryOrgs: any[]
  loading: boolean
  pagination: {
    current: number
    pageSize: number
    total: number
    showSizeChanger: boolean
    showTotal: (total: number) => string
  }
}

const props = defineProps<Props>()

defineEmits<{
  'table-change': [p: any]
  view: [record: any]
  edit: [record: any]
  delete: [record: any]
  'toggle-status': [record: any]
}>()

const formatDate = (dateString: string) => {
  if (!dateString) return '-'
  return dayjs(dateString).format('DD/MM/YYYY HH:mm')
}
</script>

