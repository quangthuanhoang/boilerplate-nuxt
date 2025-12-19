export const locationService = {
  getProvinces: async () => {
    const { data } = await useOaFetch("/api/ocm/location/provinces", {
      method: "POST",
      body: {
        _t: Date.now(),
      },
    });
    return data;
  },
  getCommune: async (provinceCode: string) => {
    const { data } = await useOaFetch(
      `/api/ocm/location/province/${provinceCode}/commune`,
      {
        method: "POST",
        body: {
          _t: Date.now(),
        },
      }
    );
    return data;
  },
};
