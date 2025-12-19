import { referenceService } from "~/services/ocm/referenceService"

export const useGetReference = () => {
  const getOrgUnitsByReference = async () => {
    return await referenceService.getOrgUnitsByReference()
  }
  const getOrgHierarchiesByReference = async () => {
    return await referenceService.getOrgHierarchiesByReference()
  }
  const getCompaniesByReference = async () => {
    return await referenceService.getCompaniesByReference()
  }
  const getChannelsByReference = async () => {
    return await referenceService.getChannelsByReference()
  }
  const getTerritoriesByReference = async () => {
    return await referenceService.getTerritoriesByReference()
  }

  return {
    getOrgUnitsByReference,
    getOrgHierarchiesByReference,
    getCompaniesByReference,
    getChannelsByReference,
    getTerritoriesByReference,
  }
}
