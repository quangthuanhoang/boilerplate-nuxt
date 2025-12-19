export const companyService = {
  getCompanies: async (params: any) => {
    const { data } = await useOaFetch('/api/ocm/companies', {
      params: params,
    })
    return data
  },
  getCompanyById: async (id: string) => {
    const { data } = await useOaFetch(`/api/ocm/companies/${id}`)
    return data
  },
  createCompany: async (payload: any) => {
    const { data } = await useOaFetch(`/api/ocm/companies`, {
      method: 'POST',
      body: payload,
    })
    return data
  },
  deleteCompany: async (id: string) => {
    const { data } = await useOaFetch(`/api/ocm/companies/${id}`, {
      method: 'DELETE',
    })
    return data
  },
  updateCompany: async (id: string, payload: any) => {
    const { data } = await useOaFetch(`/api/ocm/companies/${id}`, {
      method: 'PUT',
      body: payload,
    })
    return data
  },
}
