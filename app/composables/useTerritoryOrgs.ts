import { ref, reactive, watch, type Ref, type ComputedRef } from 'vue'
import { message } from 'ant-design-vue'
import { useGetTerritories } from './ocm/useGetTerritoryService'
import type { TerritoryAssignment } from '~/pages/ocm/territory/interface/TerritoryAssignment'

export const useTerritoryOrgs = (
  territoryId: Ref<number | undefined> | ComputedRef<number | undefined> | number,
) => {
  const { getTerritoryAssignment } = useGetTerritories()

  const territoryOrgs = ref<any[]>([])
  const loading = ref(false)

  const pagination = ref({
    page: 0,
    total: 0,
    current: 1,
    pageSize: 10,
    showQuickJumper: false,
    showSizeChanger: true,
    pageSizeOptions: ["10", "25", "50", "100"],
    showTotal: (total: number) => {
      return "Tổng số dòng " + total;
    },
  });

  const searchForm = reactive({
    quickSearch: '',
  })

  const getTerritoryIdValue = () => {
    if (typeof territoryId === 'number') {
      return territoryId
    }
    return territoryId.value
  }

  const mapAssignmentToRecord = (item: TerritoryAssignment, index: number) => {
    const orgUnit = item?.orgUnit || {}
    const territory = item?.territory || {}
    const firstChannel = Array.isArray(territory.channels) ? territory.channels[0] : null

    return {
      key: String(item.id ?? index),
      id: item.id ?? index,
      territoryId: territory.id ?? null,
      territoryName: territory.name ?? '',
      orgUnitId: orgUnit.id ?? null,
      organizationName: orgUnit.name ?? '',
      name: orgUnit.name ?? '',
      orgUnitType: orgUnit.orgUnitType ?? '',
      channel: firstChannel?.name ?? '',
      headOfUnit: orgUnit.headOfUnit ?? '',
      province: orgUnit.province ?? '',
      status: item.status === 1,
    }
  }

  const getData = async () => {
    const id = getTerritoryIdValue()
    if (!id) return

    loading.value = true

    try {
      const params: any = {
        ...searchForm,
        page: pagination.value.current - 1,
        size: pagination.value.pageSize,
        _t: Date.now(),
      };

      const result = await getTerritoryAssignment(String(id), Object.keys(params).length > 0 ? params : undefined)
      const list = (result?.value as any)?.content || result?.value || []
      territoryOrgs.value = Array.isArray(list) ? list.map(mapAssignmentToRecord) : []
      pagination.value.total = result?.value?.totalElements || 0;
    } catch (error: any) {
      message.error(error?.message)
    } finally {
      loading.value = false
    }
  }

  const handleTableChange = (p: any) => {
    if (p.current >= 1) {
      pagination.value = { ...pagination.value, ...p };
      getData();
    }
  }

  const handleSearch = (value: string) => {
    searchForm.quickSearch = value
    pagination.value.current = 1;
    getData()
  }

  // Watch territoryId để reload khi thay đổi
  if (typeof territoryId !== 'number') {
    watch(
      territoryId,
      (newId) => {
        if (newId) {
          pagination.value.current = 1;
          getData()
        }
      },
      { immediate: true },
    )
  } else if (territoryId) {
    getData()
  }

  return {
    territoryOrgs,
    loading,
    pagination,
    searchForm,
    getData,
    handleTableChange,
    handleSearch,
  }
}

function fetchTerritories() {
  throw new Error('Function not implemented.')
}

