import { orgHierarchyService } from "~/services/ocm/orgHierarchyService"

export const useGetOrgHierarchy = () => {
  const getOrgHierarchy = async (params: any) => {
    return await orgHierarchyService.getOrgHierarchy(params)
  }
  const getOrgHierarchyById = async (id: string) => {
    return await orgHierarchyService.getOrgHierarchyById(id)
  }
  const createOrgHierarchy = async (payload: any) => {
    return await orgHierarchyService.createOrgHierarchy(payload)
  }
  const deleteOrgHierarchy = async (id: string) => {
    return await orgHierarchyService.deleteOrgHierarchy(id)
  }
  const updateOrgHierarchy = async (id: string, payload: any) => {
    return await orgHierarchyService.updateOrgHierarchy(id, payload)
  }

  const getOrgHierarchyTreeById = async (id: string) => {
    return await orgHierarchyService.getOrgHierarchyTreeById(id)
  }
  const updateOrgHierarchyTree = async (id: string, payload: any) => {
    return await orgHierarchyService.updateOrgHierarchyTree(id, payload)
  }

  return {
    getOrgHierarchy,
    getOrgHierarchyById,
    createOrgHierarchy,
    deleteOrgHierarchy,
    updateOrgHierarchy,

    getOrgHierarchyTreeById,
    updateOrgHierarchyTree,
  }
}
