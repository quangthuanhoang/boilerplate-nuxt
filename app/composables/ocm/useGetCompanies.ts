import { companyService } from "~/services/ocm/companyService"

export const useGetCompanies = () => {
  const getCompanies = async (params: any) => {
    return await companyService.getCompanies(params)
  }
  const getCompanyById = async (id: string) => {
    return await companyService.getCompanyById(id)
  }
  const createCompany = async (payload: any) => {
    return await companyService.createCompany(payload)
  }
  const deleteCompany = async (id: string) => {
    return await companyService.deleteCompany(id)
  }
  const updateCompany = async (id: string, payload: any) => {
    return await companyService.updateCompany(id, payload)
  }

  return {
    getCompanies,
    getCompanyById,
    createCompany,
    deleteCompany,
    updateCompany,
  }
}
