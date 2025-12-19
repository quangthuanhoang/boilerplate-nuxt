<template>
  <TerritoriesList
    :search-form="searchForm"
    :territories="dataSource"
    :loading="loading"
    :pagination="pagination"
    :visible="visible"
    :view-mode="viewMode"
    :selected-record="selectedRecord"
    :submitting="submitting"
    :delete-record="deleteRecord"
    :delete-confirm-visible="deleteConfirmVisible"
    :deleting="deleting"
    @reload="handleReload"
    @quick-search="handleQuickSearch"
    @change-filter="handleChangeFilter"
    @add="handleAdd"
    @row-click="handleRowClick"
    @table-change="handleTableChange"
    @detail="handleDetail"
    @edit="handleEdit"
    @delete="openDeleteModal"
    @confirm-delete="confirmDelete"
    @close-delete-modal="closeDeleteModal"
    @close="handleClose"
    @change-mode="handleChangeMode"
    @submit="handleSubmitForm"
  />
  
  <div class="h-8"></div>

  <TerritoryOrgList
    v-if="selectedTerritoryId"
    :territory-id="selectedTerritoryId"
    :territory-status="selectedTerritoryStatus ?? false"
  />
</template>
  
  <script setup lang="ts">
  import { ref, reactive } from "vue";
  import { message } from "ant-design-vue";
  import TerritoriesList from "../../../components/ocm/territory/TerritoriesList.vue";
  import TerritoryOrgList from "../../../components/ocm/territory/TerritoryOrgList.vue";
  import dayjs, { type Dayjs } from "dayjs";
  import { useGetTerritories } from "~/composables/ocm/useGetTerritoryService";
  import { getTerritoryTypeLabel } from "~/utils/territory";
  import type { TerritoryDto } from "./interface/TerritoryDto";
  import type { TerritoryRecord } from "./interface/TerritoryRecord";
import { useTerritoryCrud } from "~/composables/useTerritoryCrud";
import type { TerritoryChannel } from "./interface/TerritoryChannel";
  
  definePageMeta({
    layout: "default",
    middleware: ['authenticated']
  });
  
  useSeoMeta({
    title: 'Tổ chức'
  });

  const searchForm = reactive({
    code: "",
    name: "",
    territoryType: undefined as string | undefined,
    channelId: undefined as string | number | undefined,
    status: undefined as boolean | undefined,
    createBy: "",
    ngayCapNhat: null as [Dayjs, Dayjs] | null,
    quicksearch: "",
  });
  
  const dataSource = ref<TerritoryRecord[]>([]);
  const { getTerritories } = useGetTerritories();
  
  const loading = ref(false);
  const selectedTerritoryId = ref<number | null>(null);
  const selectedTerritoryStatus = ref<boolean | null>(null);
  
  const pagination = ref({
    page: 0,
    total: 0,
    current: 1,
    pageSize: 10,
    showQuickJumper: false,
    showSizeChanger: true,
    pageSizeOptions: ["10", "25", "50", "100"],
    showTotal: (total: number) => {
      return "Tổng số dòng " + total;
    },
  });
  
  const mapToRecord = (item: TerritoryDto, index: number): TerritoryRecord => {
    const updatedDate = item.updatedAt
      ? dayjs(item.updatedAt).format("DD/MM/YYYY")
      : "";
    const statusBool = item.status === 1;
    
    const firstChannel = item.channels && item.channels.length > 0 ? item.channels[0] : null;
    
    let parentId: number | null = null;
    if (item.parent) {
      if (typeof item.parent === 'object' && item.parent !== null && 'id' in item.parent) {
        parentId = (item.parent as any).id;
      } else if (typeof item.parent === 'number') {
        parentId = item.parent;
      } else if (typeof item.parent === 'string') {
        const parsed = Number(item.parent);
        parentId = isNaN(parsed) ? null : parsed;
      }
    }

    const channelIds: number[] = item.channels && Array.isArray(item.channels)
      ? item.channels.map((ch: any) => {
          const channelId = ch.channelId ?? ch.id;
          return typeof channelId === 'number' ? channelId : (typeof channelId === 'string' ? Number(channelId) : null);
        }).filter((id: number | null): id is number => id !== null && !isNaN(id))
      : [];

    return {
      key: String(item.id ?? item.code ?? index),
      id: item.id ?? item.code ?? index,
      code: item.code ?? "",
      name: item.name ?? "",
      parent: item.parent as TerritoryRecord | null,
      parentId: parentId,
      channel: firstChannel ? (firstChannel.name || firstChannel.code || '') : '',
      channels: item.channels || [],
      channelIds: channelIds,
      territoryLevel: getTerritoryTypeLabel(item.territoryType),
      territoryType: item.territoryType,
      territoryManager: item.territoryManager ?? "",
      status: statusBool,
      updatedBy: item.updatedBy ?? "",
      updatedAt: updatedDate,
      createdAt: item.createdAt ?? "",
      createdBy: item.createdBy ?? "",
    };
  };

  const fetchTerritories = async () => {
    loading.value = true;

    try {
      const params: any = {
        ...searchForm,
        page: pagination.value.current - 1,
        size: pagination.value.pageSize,
        _t: Date.now(),
      };

      if (searchForm.ngayCapNhat && searchForm.ngayCapNhat.length === 2) {
        params.updatedFrom = dayjs(searchForm.ngayCapNhat[0]).startOf('day').format('YYYY-MM-DDTHH:mm:ss');
        params.updatedTo = dayjs(searchForm.ngayCapNhat[1]).endOf('day').format('YYYY-MM-DDTHH:mm:ss');
      }
      delete params.ngayCapNhat;

      Object.keys(params).forEach((key) => {
        if (
          params[key] === null ||
          params[key] === undefined ||
          params[key] === ""
        ) {
          delete params[key];
        }
      });

      const result = await getTerritories(Object.keys(params).length > 0 ? params : undefined);

      if (result.value && result.value.content) {
        const list: TerritoryDto[] = result.value.content || [];
        dataSource.value = Array.isArray(list)
          ? list.map((item, index) => mapToRecord(item as TerritoryDto, index))
          : [];
        pagination.value.total = result?.value?.totalElements || 0;
      }
    } catch (error: any) {
      message.error(error?.message || "Không thể tải dữ liệu vùng");
      console.error('fetchTerritories error', error);
    } finally {
      loading.value = false;
    }
  };

  const {
    visible,
    viewMode,
    selectedRecord,
    submitting,
    deleteRecord,
    deleteConfirmVisible,
    deleting,
    handleAdd,
    handleDetail,
    handleEdit,
    handleClose,
    handleChangeMode,
    handleSubmitForm,
    openDeleteModal,
    closeDeleteModal,
    confirmDelete,
  } = useTerritoryCrud(fetchTerritories);
  
  const handleTableChange = (p: any) => {
    if (p.current >= 1) {
      pagination.value = { ...pagination.value, ...p };
      fetchTerritories();
    }
  };

  const reloadMessageKey = "territory-reload";
  const handleReload = () => {
    message.loading({
      content: "Đang tải lại dữ liệu...",
      key: reloadMessageKey,
      duration: 0,
    });
    fetchTerritories()
      .then(() => {
        if (selectedTerritoryId.value) {
          const selectedRecord = dataSource.value.find(
            (record) => {
              const recordId = typeof record.id === 'number' ? record.id : Number(record.id);
              return recordId === selectedTerritoryId.value;
            }
          );
          if (selectedRecord) {
            selectedTerritoryStatus.value = selectedRecord.status;
          }
        }
        message.success({
          content: "Tải lại dữ liệu thành công!",
          key: reloadMessageKey,
        });
      })
      .catch(() => {
        message.destroy(reloadMessageKey);
      });
  };
  
  const handleQuickSearch = (value: string) => {
  searchForm.quicksearch = value;
    pagination.value.current = 1;
    fetchTerritories();
  };

  const handleChangeFilter = (value: any) => {
    Object.assign(searchForm, value);
    pagination.value.current = 1;
    fetchTerritories();
  };

  const handleRowClick = (record: TerritoryRecord) => {
    const territoryId = typeof record.id === 'number' ? record.id : Number(record.id);
    if (territoryId && !isNaN(territoryId)) {
      if (selectedTerritoryId.value === territoryId) {
        selectedTerritoryId.value = null;
        selectedTerritoryStatus.value = null;
      } else {
        selectedTerritoryId.value = territoryId;
        selectedTerritoryStatus.value = record.status;
      }
    }
  };

  fetchTerritories();
  </script>
  