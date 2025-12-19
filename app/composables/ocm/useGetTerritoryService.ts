import { territoryService } from "~/services/ocm/territoryService"

export const useGetTerritories = () => {
  const getTerritories = async (params?: any) => {
    return await territoryService.getTerritories(params)
  }
  const getTerritoryById = async (id: string) => {
    return await territoryService.getTerritoryById(id)
  }
  const createTerritory = async (payload: any) => {
    return await territoryService.createTerritory(payload)
  }
  const deleteTerritory = async (id: string) => {
    return await territoryService.deleteTerritory(id)
  }
  const updateTerritory = async (id: string, payload: any) => {
    return await territoryService.updateTerritory(id, payload)
  }
  const updateTerritoryStatus = async (id: string, payload: any) => {
    return await territoryService.updateTerritoryStatus(id, payload)
  }


  const getTerritoryAssignment = async (id: string, params?: any) => {
    return await territoryService.getTerritoryAssignment(id, params)
  }
  const assignTerritory = async (id: string, payload: any) => {
    return await territoryService.assignTerritory(id, payload)
  }
  const unassignTerritory = async (id: string, payload: any) => {
    return await territoryService.unassignTerritory(id, payload)
  }
  const updateTerritoryAssignmentStatus = async (id: string, payload: any) => {
    return await territoryService.updateTerritoryAssignmentStatus(id, payload)
  }

  return {
    getTerritories,
    getTerritoryById,
    createTerritory,
    deleteTerritory,
    updateTerritory,
    updateTerritoryStatus,

    getTerritoryAssignment,
    assignTerritory,
    unassignTerritory,
    updateTerritoryAssignmentStatus,
  }
}
