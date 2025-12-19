import { mediaService } from "~/services/media/mediaService";

export const useMedia = () => {
  const getFileById = async (id: string) => {
    return await mediaService.getFileById(id);
  };
  const getFileUrl = async (id: string) => {
    return await mediaService.getFileUrl(id);
  };
  const uploadFile = async (payload: any) => {
    return await mediaService.uploadFile(payload);
  };
  const deleteFile = async (id: string) => {
    return await mediaService.deleteFile(id);
  };

  return {
    getFileById,
    getFileUrl,
    uploadFile,
    deleteFile,
  };
};
