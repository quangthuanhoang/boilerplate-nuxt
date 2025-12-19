export const orgUnitService = {
  getOrgUnit: async (params: any) => {
    const { data } = await useOaFetch('/api/ocm/orgunits', {
      params: params,
    })
    return data
  },
  getOrgUnitById: async (id: string) => {
    const { data } = await useOaFetch(`/api/ocm/orgunits/${id}`)
    return data
  },
  createOrgUnit: async (payload: any) => {
    const { data } = await useOaFetch(`/api/ocm/orgunits`, {
      method: 'POST',
      body: payload,
    })
    return data
  },
  deleteOrgUnit: async (id: string) => {
    const { data } = await useOaFetch(`/api/ocm/orgunits/${id}`, {
      method: 'DELETE',
    })
    return data
  },
  updateOrgUnit: async (id: string, payload: any) => {
    const { data } = await useOaFetch(`/api/ocm/orgunits/${id}`, {
      method: 'PUT',
      body: payload,
    })
    return data
  },
}
