import { ref } from 'vue'
import { message } from 'ant-design-vue'
import { territoryService } from '~/services/ocm/territoryService'
import { useGetTerritories } from '~/composables/ocm/useGetTerritoryService'
import { getTerritoryTypeLabel } from '~/utils/territory'
import dayjs from 'dayjs'
import type { TerritoryRecord } from '~/pages/ocm/territory/interface/TerritoryRecord'
import type { TerritoryDto } from '~/pages/ocm/territory/interface/TerritoryDto'
import type { TerritoryChannel } from '~/pages/ocm/territory/interface/TerritoryChannel'

export const useTerritoryCrud = (onSuccess?: () => Promise<void>) => {
  const visible = ref(false)
  const viewMode = ref<'view' | 'create' | 'edit'>('view')
  const selectedRecord = ref<TerritoryRecord | null>(null)
  const submitting = ref(false)
  const deleteRecord = ref<TerritoryRecord | null>(null)
  const deleteConfirmVisible = ref(false)
  const deleting = ref(false)
  const loadingDetail = ref(false)
  const { getTerritoryById } = useGetTerritories()

  const handleAdd = () => {
    visible.value = true
    selectedRecord.value = null
    viewMode.value = 'create'
  }

  const mapDtoToRecord = (item: TerritoryDto): TerritoryRecord => {
    const updatedDate = item.updatedAt
      ? dayjs(item.updatedAt).format("DD/MM/YYYY")
      : "";
    const statusBool = item.status === 1;
    
    let parentId: number | null = null;
    if (item.parent) {
      if (typeof item.parent === 'object' && item.parent !== null && 'id' in item.parent) {
        parentId = (item.parent as any).id;
      } else if (typeof item.parent === 'number') {
        parentId = item.parent;
      } else if (typeof item.parent === 'string') {
        const parsed = Number(item.parent);
        parentId = isNaN(parsed) ? null : parsed;
      }
    }

    const channelIds: number[] = item.channels && Array.isArray(item.channels)
      ? item.channels.map((ch: any) => {
          const channelId = ch.channelId ?? ch.id;
          return typeof channelId === 'number' ? channelId : (typeof channelId === 'string' ? Number(channelId) : null);
        }).filter((id: number | null): id is number => id !== null && !isNaN(id))
      : [];

    const firstChannel = item.channels && item.channels.length > 0 ? item.channels[0] : null;

    return {
      key: String(item.id ?? item.code ?? ''),
      id: item.id ?? item.code ?? '',
      code: item.code ?? "",
      name: item.name ?? "",
      parent: item.parent as TerritoryRecord | null,
      parentId: parentId,
      channel: firstChannel ? (firstChannel.name || firstChannel.code || '') : '',
      channels: item.channels || [],
      channelIds: channelIds,
      territoryLevel: getTerritoryTypeLabel(item.territoryType),
      territoryType: item.territoryType,
      territoryManager: item.territoryManager ?? "",
      status: statusBool,
      updatedBy: item.updatedBy ?? "",
      updatedAt: updatedDate,
      createdAt: item.createdAt ?? "",
      createdBy: item.createdBy ?? "",
    };
  }

  const handleDetail = async (record: TerritoryRecord) => {
    if (!record.id) {
      message.error('Không tìm thấy ID vùng thị trường')
      return
    }

    loadingDetail.value = true
    visible.value = true
    viewMode.value = 'view'
    
    try {
      const id = typeof record.id === 'number' ? String(record.id) : record.id
      const result = await getTerritoryById(id)
      const item = (result as any)?.value ?? result as TerritoryDto
    
      if (item) {
        const mappedRecord = mapDtoToRecord(item)
        selectedRecord.value = mappedRecord
      } else {
        // Fallback to record from list if API fails
        let parentId: number | null = null;
        if (record.parentId) {
          parentId = typeof record.parentId === 'number' ? record.parentId : Number(record.parentId);
          if (isNaN(parentId)) parentId = null;
        } else if (record.parent && typeof record.parent === 'object' && record.parent.id) {
          const id = record.parent.id;
          parentId = typeof id === 'number' ? id : (typeof id === 'string' ? Number(id) : null);
          if (parentId !== null && isNaN(parentId)) parentId = null;
        }
        
        selectedRecord.value = {
          ...record,
          code: record.code ?? '',
          name: record.name ?? '',
          territoryType: record.territoryType ?? record.territoryLevel,
          parentId: parentId,
          channelIds: record.channelIds ?? [],
        }
      }
    } catch (error: any) {
      message.error(error?.message || 'Không thể tải chi tiết vùng thị trường')
      // Fallback to record from list
    let parentId: number | null = null;
    if (record.parentId) {
      parentId = typeof record.parentId === 'number' ? record.parentId : Number(record.parentId);
      if (isNaN(parentId)) parentId = null;
    } else if (record.parent && typeof record.parent === 'object' && record.parent.id) {
      const id = record.parent.id;
      parentId = typeof id === 'number' ? id : (typeof id === 'string' ? Number(id) : null);
      if (parentId !== null && isNaN(parentId)) parentId = null;
    }
    
    selectedRecord.value = {
      ...record,
      code: record.code ?? '',
      name: record.name ?? '',
      territoryType: record.territoryType ?? record.territoryLevel,
      parentId: parentId,
      channelIds: record.channelIds ?? [],
    }
    } finally {
      loadingDetail.value = false
    }
  }

  const handleEdit = (record: TerritoryRecord) => {
    let parentId: number | null = null;
    if (record.parentId) {
      parentId = typeof record.parentId === 'number' ? record.parentId : Number(record.parentId);
      if (isNaN(parentId)) parentId = null;
    } else if (record.parent && typeof record.parent === 'object' && record.parent.id) {
      const id = record.parent.id;
      parentId = typeof id === 'number' ? id : (typeof id === 'string' ? Number(id) : null);
      if (parentId !== null && isNaN(parentId)) parentId = null;
    }
    
    visible.value = true
    selectedRecord.value = {
      ...record,
      code: record.code ?? '',
      name: record.name ?? '',
      territoryType: record.territoryType ?? record.territoryLevel,
      parentId: parentId,
      channelIds: record.channelIds ?? [],
    }
    viewMode.value = 'edit'
  }

  const handleClose = () => {
    visible.value = false
  }

  const handleChangeMode = (mode: string) => {
    viewMode.value = mode as 'view' | 'create' | 'edit'
  }

  const handleSubmitForm = async (data: any) => {
    const formValue = { ...(data || {}) }
    if (submitting.value) return
    submitting.value = true
    try {
      let result
      if (viewMode.value === 'create') {
        const payloadRaw = {
          parentId: formValue.parentId,
          channelIds: formValue.channelIds,
          territoryType: formValue.territoryType,
          code: formValue.code?.trim(),
          name: formValue.name,
          territoryManager: formValue.territoryManager,
        }
        const payload = Object.fromEntries(
          Object.entries(payloadRaw).filter(
            ([, value]) => value !== null && value !== undefined && value !== '' && value !== 0
          )
        )
        await territoryService.createTerritory(payload)
        message.success('Thêm mới vùng thành công!')
        if (onSuccess) await onSuccess()
        visible.value = false
      } else if (viewMode.value === 'edit') {
        if (!selectedRecord.value?.id) {
          message.error('Không xác định được vùng để cập nhật')
          return
        }
        const payloadRaw = {
          parentId: formValue.parentId,
          channelIds: formValue.channelIds,
          territoryType: formValue.territoryType,
          code: formValue.code?.trim(),
          name: formValue.name?.trim(),
          territoryManager: formValue.territoryManager,
        }
        const payload = Object.fromEntries(
          Object.entries(payloadRaw).filter(
            ([, value]) => value !== null && value !== undefined && value !== '' && value !== 0
          )
        )
        await territoryService.updateTerritory(selectedRecord.value.id as any, payload)
        message.success('Cập nhật vùng thành công!')
        if (onSuccess) await onSuccess()
        visible.value = false
      }
    } catch (error: any) {
    } finally {
      submitting.value = false
    }
  }

  const openDeleteModal = (record: TerritoryRecord) => {
    deleteRecord.value = record
    deleteConfirmVisible.value = true
  }

  const closeDeleteModal = () => {
    deleteConfirmVisible.value = false
    deleteRecord.value = null
  }

  const handleDelete = async (record: TerritoryRecord) => {
    try {
      await territoryService.deleteTerritory(record.id as any)
      message.success(`Đã xóa: ${record.name}`)
      if (onSuccess) await onSuccess()
      if (selectedRecord.value?.id === record.id) {
        selectedRecord.value = null
      }
    } catch (error: any) {
      message.error(error?.message || 'Không thể xóa vùng')
    }
  }

  const confirmDelete = async () => {
    if (!deleteRecord.value || deleting.value) return
    deleting.value = true
    try {
      await handleDelete(deleteRecord.value)
      closeDeleteModal()
    } finally {
      deleting.value = false
    }
  }

  return {
    visible,
    viewMode,
    selectedRecord,
    submitting,
    deleteRecord,
    deleteConfirmVisible,
    deleting,
    loadingDetail,
    handleAdd,
    handleDetail,
    handleEdit,
    handleClose,
    handleChangeMode,
    handleSubmitForm,
    openDeleteModal,
    closeDeleteModal,
    confirmDelete,
  }
}

