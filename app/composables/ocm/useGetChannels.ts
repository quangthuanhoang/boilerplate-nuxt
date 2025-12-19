import { channelsService } from "~/services/ocm/channelsService"

export const useGetChannels = () => {
  const getChannels = async (params: any) => {
    return await channelsService.getChannels(params)
  }
  const getChannelById = async (id: string) => {
    return await channelsService.getChannelById(id)
  }
  const createChannel = async (payload: any) => {
    return await channelsService.createChannel(payload)
  }
  const updateChannel = async (id: string, payload: any) => {
    return await channelsService.updateChannel(id, payload)
  }
  const deleteChannel = async (id: string) => {
    return await channelsService.deleteChannel(id)
  }

  const getChannelTerritoryAssignment = async (id: string) => {
    return await channelsService.getChannelTerritoryAssignment(id)
  }
  const getChannelOrgUnitAssignment = async (id: any) => {
    return await channelsService.getChannelOrgUnitAssignment(id)
  }
  const assignChannel = async (id: string, payload: any) => {
    return await channelsService.assignChannel(id, payload)
  }
  const unassignChannel = async (id: string, payload: any) => {
    return await channelsService.unassignChannel(id, payload)
  }

  return {
    getChannels,
    getChannelById,
    createChannel,
    deleteChannel,
    updateChannel,

    getChannelTerritoryAssignment,
    getChannelOrgUnitAssignment,
    assignChannel,
    unassignChannel,
  }
}
