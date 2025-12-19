import { globalService } from "~/services/globalService"

export const useGetGlobal = () => {
  const getGlobalListByCode = async (code: string) => {
    return await globalService.getGlobalListByCode(code)
  }

  return {
    getGlobalListByCode,
  }
}
