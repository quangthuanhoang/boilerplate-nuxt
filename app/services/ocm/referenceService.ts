export const referenceService = {
  getOrgUnitsByReference: async () => {
    const { data } = await useOaFetch("/api/ocm/reference/orgunits", {
      params: {
        _t: Date.now(),
      },
    });
    return data;
  },
  getOrgHierarchiesByReference: async () => {
    const { data } = await useOaFetch("/api/ocm/reference/org-hierarchies", {
      params: {
        _t: Date.now(),
      },
    });
    return data;
  },
  getCompaniesByReference: async () => {
    const { data } = await useOaFetch("/api/ocm/reference/companies", {
      params: {
        _t: Date.now(),
      },
    });
    return data;
  },
  getChannelsByReference: async () => {
    const { data } = await useOaFetch("/api/ocm/reference/channels", {
      params: {
        _t: Date.now(),
      },
    });
    return data;
  },
  getTerritoriesByReference: async () => {
    const { data } = await useOaFetch('/api/ocm/reference/territories')
    return data
  },
}
