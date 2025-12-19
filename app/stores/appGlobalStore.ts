import { defineStore } from "pinia";
import { ref } from "vue";

import { globalService } from "~/services/globalService";

interface GlobalListItem {
  name: string;
  value: string | number;
}

type GlobalList = Record<string, GlobalListItem[]>;

export const useGlobalListStore = defineStore(
  "globalListStore",
  () => {
    const loading = ref(false);
    const globalListItems = ref<GlobalList>({});

    const fetchGlobalList = async (code: string): Promise<GlobalList> => {
      const temp: GlobalList = { ...globalListItems.value };

      if (temp[code] === undefined) {
        temp[code] = [];
      }

      if (temp[code].length === 0) {
        loading.value = true;
        try {
          const result = await globalService.getGlobalListByCode(code);
          const data = result.value || [];

          temp[code] = data.map((item: GlobalListItem) => {
            return { ...item };
          });
        } catch (error) {
          console.error("Lỗi khi tải danh sách toàn cục:", code, error);
          temp[code] = [];
        } finally {
          loading.value = false;
        }
      }

      globalListItems.value = { ...temp };
      return globalListItems.value;
    };

    const getGlobalItemByCode = async (
      code: string
    ): Promise<GlobalListItem[]> => {
      if (
        globalListItems.value[code] === undefined ||
        globalListItems.value[code].length === 0
      ) {
        await fetchGlobalList(code);
      }

      return Promise.resolve(globalListItems.value[code] || []);
    };

    return {
      globalListItems,
      loading,

      fetchGlobalList,
      getGlobalItemByCode,
    };
  },
  { persist: true }
);
