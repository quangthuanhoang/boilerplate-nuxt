import dayjs from "dayjs"

  export const territoryService = {
  // territoriy
  getTerritories: async (params?: any) => {
    const { data } = await useOaFetch('/api/ocm/territories', {
      key: `territories-${Date.now()}`,
      server: false,
      immediate: true,
      params: params,
    })
    return data
  },
  getTerritoryById: async (id: string) => {
    const { data } = await useOaFetch(`/api/ocm/territories/${id}`)
    return data
  },
  createTerritory: async (payload: any) => {
    const { data, error } = await useOaFetch(`/api/ocm/territories`, {
      method: 'POST',
      body: payload,
      skipErrorHandler: true,
    } as any)
    if (error.value) {
      const errorMessage = error.value.data?.message || error.value.message || 'Không thể thêm mới vùng'
      throw new Error(errorMessage)
    }
    return data
  },
  deleteTerritory: async (id: string) => {
    const { data } = await useOaFetch(`/api/ocm/territories/${id}`, {
      method: 'DELETE',
    })
    return data
  },
  updateTerritory: async (id: string, payload: any) => {
    const { data, error } = await useOaFetch(`/api/ocm/territories/${id}`, {
      method: 'PUT',
      body: payload,
      skipErrorHandler: true,
    } as any)
    if (error.value) {
      const errorMessage = error.value.data?.message || error.value.message || 'Không thể cập nhật vùng'
      throw new Error(errorMessage)
    }
    return data
  },
  updateTerritoryStatus: async (id: string, payload: any) => {
    const { data } = await useOaFetch(`/api/ocm/territories/${id}/status`, {
      key: `territory-status-${id}-${dayjs().format('YYYY-MM-DD HH:mm:ss')}`,
      method: 'PUT',
      body: payload,
    })
    return data
  },

  // territory-assignment
  getTerritoryAssignment: async (id: string, params?: any) => {
    const { data } = await useOaFetch(`/api/ocm/territories/assignment/${id}`, {
      params: params,
      key: `territory-assignment-${id}-${dayjs().format('YYYY-MM-DD HH:mm:ss')}`,
    })
    return data
  },
  assignTerritory: async (id: string, payload: any) => {
    const { data } = await useOaFetch(`/api/ocm/territories/assignment/${id}/assign`, {
      method: 'POST',
      body: payload,
      key: `territory-assignment-assign-${id}-${dayjs().format('YYYY-MM-DD HH:mm:ss')}`,
    })
    return data
  },
  unassignTerritory: async (id: string, payload: any) => {
    const { data } = await useOaFetch(`/api/ocm/territories/assignment/${id}/unassign`, {
      method: 'PUT',
      body: payload,
      key: `territory-assignment-unassign-${id}-${dayjs().format('YYYY-MM-DD HH:mm:ss')}`,
    })
    return data
  },
  updateTerritoryAssignmentStatus: async (id: string, payload: any) => {
    const { data } = await useOaFetch(`/api/ocm/territories/assignment/${id}/update-status`, {
      method: 'PUT',
      body: payload,
      key: `territory-assignment-update-status-${id}-${dayjs().format('YYYY-MM-DD HH:mm:ss')}`,
    })
    return data
  },
}
