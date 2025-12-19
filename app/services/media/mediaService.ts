export const mediaService = {
  getFileById: async (id: string) => {
    const { data } = await useOaFetch(`/api/media/files/${id}`)
    return data
  },
  getFileUrl: async (id: string) => {
    const { data } = await useOaFetch(`/api/media/files/file-url/${id}`)
    return data
  },
  deleteFile: async (id: string) => {
    const { data } = await useOaFetch(`/api/media/files/${id}`, {
      method: 'DELETE',
    })
    return data
  },
  uploadFile: async (payload: any) => {
    const { data } = await useOaFetch(`/api/media/files/upload`, {
      method: 'POST',
      body: payload,
    })
    return data
  },
}
