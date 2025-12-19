export const globalService = {
  getGlobalListByCode: async (code: string) => {
    const { data } = await useOaFetch("/api/ocm/global-list/by-code", {
      params: {
        code: code,
      },
    });
    return data;
  },
};
