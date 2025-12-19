import { computed, type Ref } from 'vue'
import dayjs, { type Dayjs } from 'dayjs'
import type { TerritoryRecord } from '~/utils/territory'

interface TerritorySearchForm {
  code: string
  name: string
  territoryType: string
  channelId: string
  status: boolean | undefined
  createBy: string
  ngayCapNhat: [Dayjs, Dayjs] | null
}

export const useTerritoryFilter = (
  dataSource: Ref<TerritoryRecord[]>,
  searchForm: TerritorySearchForm
) => {
  const filteredDataSource = computed(() => {
    let filtered = [...dataSource.value]

    if (searchForm.code) {
      filtered = filtered.filter((item) =>
        item.code?.toLowerCase().includes(searchForm.code.toLowerCase())
      )
    }

    if (searchForm.name) {
      filtered = filtered.filter((item) =>
        item.name?.toLowerCase().includes(searchForm.name.toLowerCase())
      )
    }

    if (searchForm.territoryType) {
      filtered = filtered.filter((item) => item.territoryLevel === searchForm.territoryType)
    }

    if (searchForm.channelId) {
      filtered = filtered.filter((item) =>
        item.channel.toLowerCase().includes(searchForm.channelId.toLowerCase())
      )
    }

    if (searchForm.status !== undefined) {
      filtered = filtered.filter((item) => item.status === searchForm.status)
    }

    if (searchForm.createBy) {
      filtered = filtered.filter((item) =>
        item.updatedBy?.toLowerCase().includes(searchForm.createBy.toLowerCase())
      )
    }

    if (searchForm.ngayCapNhat && searchForm.ngayCapNhat.length === 2) {
      const [start, end] = searchForm.ngayCapNhat
      filtered = filtered.filter((item) => {
        const itemDate = dayjs(item.updatedAt, 'DD/MM/YYYY')
        return (
          itemDate.isValid() &&
          (itemDate.isAfter(start, 'day') || itemDate.isSame(start, 'day')) &&
          (itemDate.isBefore(end, 'day') || itemDate.isSame(end, 'day'))
        )
      })
    }

    return filtered
  })

  return {
    filteredDataSource,
  }
}

