export const channelsService = {
  getChannels: async (params: any) => {
    const { data } = await useOaFetch("/api/ocm/channels", {
      params: params,
    });
    return data;
  },
  getChannelById: async (id: string) => {
    const { data } = await useOaFetch(`/api/ocm/channels/${id}`);
    return data;
  },
  createChannel: async (payload: any) => {
    const { data } = await useOaFetch(`/api/ocm/channels`, {
      method: "POST",
      body: payload,
    });
    return data;
  },
  deleteChannel: async (id: string) => {
    const { data } = await useOaFetch(`/api/ocm/channels/${id}`, {
      method: "DELETE",
    });
    return data;
  },
  updateChannel: async (id: string, payload: any) => {
    const { data } = await useOaFetch(`/api/ocm/channels/${id}`, {
      method: "PUT",
      body: payload,
    });
    return data;
  },

  // --- Assignment APIs ---
  getChannelTerritoryAssignment: async (id: string) => {
    const { data } = await useOaFetch(
      `/api/ocm/channels/${id}/assignment/territory`,
      {
        params: {
          _t: Date.now(),
        },
      }
    );
    return data;
  },

  getChannelOrgUnitAssignment: async (id: any) => {
    const { data } = await useOaFetch(
      `/api/ocm/channels/${id}/assignment/orgunit`,
      {
        params: {
          _t: Date.now(),
        },
      }
    );
    return data;
  },

  assignChannel: async (id: string, payload: any) => {
    const { data } = await useOaFetch(`/api/ocm/channels/${id}/assignment`, {
      method: "POST",
      body: payload,
    });
    return data;
  },

  unassignChannel: async (id: string, payload: any) => {
    const { data } = await useOaFetch(`/api/ocm/channels/${id}/unassignment`, {
      method: "POST",
      body: payload,
    });
    return data;
  },
};
