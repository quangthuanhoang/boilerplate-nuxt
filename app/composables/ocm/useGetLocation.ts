import { locationService } from "~/services/ocm/locationService"

export const useGetLocation = () => {
  const getProvinces = async () => {
    return await locationService.getProvinces()
  }
  const getCommune = async (provinceCode: string) => {
    return await locationService.getCommune(provinceCode)
  }

  return {
    getProvinces,
    getCommune,
  }
}
