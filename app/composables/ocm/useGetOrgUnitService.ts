import { orgUnitService } from "~/services/ocm/orgUnitService"

export const useGetOrgUnit = () => {
  const getOrgUnit = async (params: any) => {
    return await orgUnitService.getOrgUnit(params)
  }
  const getOrgUnitById = async (id: string) => {
    return await orgUnitService.getOrgUnitById(id)
  }
  const createOrgUnit = async (payload: any) => {
    return await orgUnitService.createOrgUnit(payload)
  }
  const deleteOrgUnit = async (id: string) => {
    return await orgUnitService.deleteOrgUnit(id)
  }
  const updateOrgUnit = async (id: string, payload: any) => {
    return await orgUnitService.updateOrgUnit(id, payload)
  }

  return {
    getOrgUnit,
    getOrgUnitById,
    createOrgUnit,
    deleteOrgUnit,
    updateOrgUnit,
  }
}
