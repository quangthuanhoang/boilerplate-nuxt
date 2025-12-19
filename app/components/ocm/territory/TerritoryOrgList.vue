<template>
  <oa-table
    table-key="cmTerritoryOrgList"
    title="Danh sách tổ chức thuộc vùng"
    :export-data="territoryOrgs"
    :export-file-name="'Danh-sach-to-chuc-thuoc-vung.xlsx'"
    :export-sheet-name="'Danh-sách'"
    :filter-width="660"
    :filter-data="searchForm"
    :is-show-filter="false"
    @refresh="handleReload"
    @search="handleSearch"
  >
    <template #actions>
      <a-button
        type="primary"
        class="flex! justify-center items-center!"
        :disabled="!canAssignOrganization"
        @click="handleAdd"
      >
        Gán tổ chức
      </a-button>
    </template>

    <TerritoryOrgTable
      :territory-orgs="territoryOrgs"
      :loading="loading"
      :pagination="pagination"
      @table-change="handleTableChange"
      @delete="openDeleteModal"
      @toggle-status="handleToggleStatus"
    />

    <TerritoryOrgModalDelete
      :visible="deleteConfirmVisible"
      :deleting="deleting"
      :delete-record="deleteRecord"
      @confirm="confirmDelete"
      @close="closeDeleteModal"
    />

    <assignment
      :selected-record="selectedRecord"
      :visible="visible"
      @close="handleClose"
      @success="handleSuccess"
    />
  </oa-table>
</template>

<script setup lang="ts">
import { ref, computed, toRef } from 'vue'
import { message } from 'ant-design-vue'
import { useTerritoryOrgs } from '~/composables/useTerritoryOrgs'
import { useGetTerritories } from '~/composables/ocm/useGetTerritoryService'
import TerritoryOrgTable from './TerritoryOrgTable.vue'
import TerritoryOrgModalDelete from './TerritoryOrgModalDelete.vue'
import Assignment from '../territory/Assignment.vue'

interface Props {
  territoryId?: number
  territoryStatus?: boolean | number
}

const props = withDefaults(defineProps<Props>(), {
  territoryId: 0,
  territoryStatus: false,
})

const { getTerritoryAssignment, unassignTerritory, updateTerritoryAssignmentStatus } = useGetTerritories()

const {
  territoryOrgs,
  loading,
  pagination,
  searchForm,
  getData,
  handleTableChange,
  handleSearch,
} = useTerritoryOrgs(toRef(props, 'territoryId'))

const canAssignOrganization = computed(() => {
  const hasTerritoryId = props.territoryId && props.territoryId > 0
  const isActive = props.territoryStatus === true || props.territoryStatus === 1
  return hasTerritoryId && isActive
})

const visible = ref(false)
const selectedRecord = ref({})
const deleteRecord = ref<any>(null)
const deleteConfirmVisible = ref(false)
const deleting = ref(false)

const handleAdd = () => {
  visible.value = true
  selectedRecord.value = {
    territoryId: props.territoryId || null,
    territory: {
      id: props.territoryId || null,
    },
  }
}

const handleView = async (record: any) => {
  try {
    visible.value = true
    selectedRecord.value = record
  } catch (error: any) {
    message.error(error?.message || 'Không thể xem chi tiết tổ chức')
  }
}

const handleEdit = (record: any) => {
  visible.value = true
  selectedRecord.value = record
  message.info('Chỉnh sửa tổ chức')
}

const openDeleteModal = (record: any) => {
  deleteRecord.value = record
  deleteConfirmVisible.value = true
}

const closeDeleteModal = () => {
  deleteConfirmVisible.value = false
  deleteRecord.value = null
}

const confirmDelete = async () => {
  if (!deleteRecord.value || deleting.value) return
  
  if (!deleteRecord.value.orgUnitId) {
    message.error('Không tìm thấy ID tổ chức')
    return
  }
  
  deleting.value = true
  try {
    const territoryId = typeof deleteRecord.value?.territoryId === 'number' 
      ? String(deleteRecord.value.territoryId) 
      : deleteRecord.value?.territoryId
    
    const orgUnitId = typeof deleteRecord.value.orgUnitId === 'number' 
      ? deleteRecord.value.orgUnitId 
      : Number(deleteRecord.value.orgUnitId)
    
    await unassignTerritory(territoryId, {
      orgUnitId: orgUnitId,
    })
    message.success('Bỏ gán tổ chức thành công!')
    await getData()
    closeDeleteModal()
  } catch (error: any) {
    message.error(error?.message || 'Không thể bỏ gán tổ chức')
  } finally {
    deleting.value = false
  }
}

const handleClose = () => {
  visible.value = false
}

const handleSuccess = async () => {
  visible.value = false
  await getData()
}

const reloadMessageKey = 'territory-org-reload'
const handleReload = async () => {
  message.loading({
    content: 'Đang tải lại dữ liệu...',
    key: reloadMessageKey,
    duration: 0,
  })
  try {
    await getData()
    message.success({
      content: 'Tải lại dữ liệu thành công!',
      key: reloadMessageKey,
    })
  } catch (error: any) {
    message.error({
      content: error?.message || 'Không thể tải lại dữ liệu',
      key: reloadMessageKey,
    })
  }
}

const handleToggleStatus = async (record: any) => {
  if (!record.id) {
    message.error('Không tìm thấy ID assignment')
    return
  }
  if (!record.orgUnitId) {
    message.error('Không tìm thấy ID tổ chức')
    return
  }
  try {
    const newStatusBoolean = !record.status
    const newStatus = newStatusBoolean ? 1 : 0
    const assignmentId = typeof record.id === 'number' ? String(record.id) : record.id
    const orgUnitId = typeof record.orgUnitId === 'number' ? record.orgUnitId : Number(record.orgUnitId)
    
    await updateTerritoryAssignmentStatus(assignmentId, {
      orgUnitId: orgUnitId,
      status: newStatus,
    })
    message.success(`Đã ${newStatusBoolean ? 'kích hoạt' : 'vô hiệu hóa'} tổ chức thành công`)
    await getData()
  } catch (error: any) {
    message.error(error?.message || 'Không thể cập nhật trạng thái')
  }
}
</script>
