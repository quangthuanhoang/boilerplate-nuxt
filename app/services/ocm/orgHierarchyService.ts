export const orgHierarchyService = {
  // org-hierarchy
  getOrgHierarchy: async (params: any) => {
    const { data } = await useOaFetch('/api/ocm/orghierarchy', {
      params: params,
    })
    return data
  },
  getOrgHierarchyById: async (id: string) => {
    const { data } = await useOaFetch(`/api/ocm/orghierarchy/${id}`)
    return data
  },
  createOrgHierarchy: async (payload: any) => {
    const { data } = await useOaFetch(`/api/ocm/orghierarchy`, {
      method: 'POST',
      body: payload,
    })
    return data
  },
  deleteOrgHierarchy: async (id: string) => {
    const { data } = await useOaFetch(`/api/ocm/orghierarchy/${id}`, {
      method: 'DELETE',
    })
    return data
  },
  updateOrgHierarchy: async (id: string, payload: any) => {
    const { data } = await useOaFetch(`/api/ocm/orghierarchy/${id}`, {
      method: 'PUT',
      body: payload,
    })
    return data
  },

  // org-hierarchy/tree
  getOrgHierarchyTreeById: async (id: string) => {
    const { data } = await useOaFetch(`/api/ocm/orghierarchy/tree/${id}`)
    return data
  },
  updateOrgHierarchyTree: async (id: string, payload: any) => {
    const { data } = await useOaFetch(`/api/ocm/orghierarchy/tree/${id}`, {
      method: 'PUT',
      body: payload,
    })
    return data
  },
}
