import { defineStore } from "pinia";
import { locationService } from "~/services/ocm/locationService";

export const useLocationStore = defineStore(
  "location",
  () => {
    const provinces = ref([]);
    const communes = ref([]);

    const fetchProvinces = async () => {
      try {
        const result = await locationService.getProvinces();
        if (result.value) {
          provinces.value = result.value || [];
        }
      } catch (error) {
        console.error("Lỗi khi tải danh sách Tỉnh/Thành phố:", error);
        provinces.value = [];
      }
    };

    const fetchCommune = async (provinceCode: string) => {
      try {
        const result = await locationService.getCommune(provinceCode);

        if (result.value) {
          communes.value = result.value || [];
        }
      } catch (error) {
        console.error("Lỗi khi tải danh sách Xã/ Phường:", error);
        communes.value = [];
      }
    };

    return {
      provinces,
      communes,
      fetchProvinces,
      fetchCommune,
    };
  },
  { persist: true }
);
