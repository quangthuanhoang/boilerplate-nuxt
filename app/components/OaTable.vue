<template>
  <a-card
    :bordered="false"
    class="oa-card-table"
    v-bind="$attrs"
  >
    <template #title>
      <h2>{{ title }}</h2>
    </template>
    <template #extra>
      <div class="flex gap-2">
        <slot name="actions" />
        <a-input
          v-model:value="searchText"
          placeholder="Tìm kiếm nhanh.."
          @change="onSearch"
        >
          <template #prefix>
            <IconSearch size="14" />
          </template>
        </a-input>
        <a-tooltip v-if="isShowFilter" title="Bộ lọc">
          <a-button
            class="flex! justify-center items-center! oa-btn-outline"
            @click="showFilterDrawer"
          >
            <IconFilterCog size="18" />
            <span class="ml-2">Lọc</span>
          </a-button>
        </a-tooltip>
        <a-tooltip title="Xuất dữ liệu ra excel">
          <a-button
            class="flex! justify-center items-center!"
            shape="circle"
            @click="onExportExcel"
          >
            <IconDownload size="18"/>
          </a-button>
        </a-tooltip>
        <a-tooltip title="Tải lại dữ liệu">
          <a-button
            class="flex! justify-center items-center!"
            shape="circle"
            @click="onRefresh"
          >
            <IconReload size="18"/>
          </a-button>
        </a-tooltip>
        <a-tooltip title="Thiết lập">
          <a-button
            class="flex! justify-center items-center!"
            shape="circle"
            @click="showSettingsDrawer"
          >
            <IconSettings size="18"/>
          </a-button>
        </a-tooltip>
      </div>
    </template>
    <oa-drawer
      v-model:open="openFilter"
      title="Bộ lọc"
      :width="filterWidth"
    >
      <div v-if="filterItems.length > 0">
        <a-form-item
          label="Bộ lọc đã lưu"
        >
          <div class="flex gap-2">
            <a-select
              v-model:value="selectedFilter"
              :options="filterItems"
              :field-names="{ label: 'name', value: 'id' }"
              allow-clear
              @change="onChangeSavedFilter"
            />
            <a-button
              class="flex! justify-center items-center!"
              shape="circle"
            >
              <IconSettings size="18"/>
            </a-button>
          </div>
        </a-form-item>
        <a-divider />
      </div>

      <slot name="filterForm" />
      <template #extra>
        <a-button
          class="flex! justify-center items-center!"
          @click="onSaveFilter"
        >
          Lưu bộ lọc
        </a-button>
      </template>
      <template #footer>
        <div class="flex justify-between items-center gap-2">
          <a-button
            class="w-1/2"
            @click="onResetFilter"
          >
            Bỏ lọc
          </a-button>
          <a-button
            class="w-1/2"
            type="primary"
            @click="onApplyFilter"
          >
            Áp dụng
          </a-button>
        </div>
      </template>
    </oa-drawer>
    <oa-drawer
      v-model:open="openSettings"
      title="Thiết lập"
      :width="settingsWidth"
    >
      <a-radio-group
        v-model:value="settingsActiveKey"
        button-style="solid"
        class="w-full"
      >
        <a-radio-button
          value="cols"
          class="w-1/2"
        >
          Hiển thị cột
        </a-radio-button>
        <a-radio-button
          value="others"
          class="w-1/2"
        >
          Khác
        </a-radio-button>
      </a-radio-group>
      <a-tabs
        v-model:active-key="settingsActiveKey"
        class="settings-tab"
      >
        <a-tab-pane
          key="cols"
        >
          Content of Tab 1
        </a-tab-pane>
        <a-tab-pane
          key="others"
        >
          Content of Tab 2
        </a-tab-pane>
      </a-tabs>
      <slot name="settingsForm" />
      <template #footer>
        <div class="flex justify-between items-center gap-2">
          <a-button
            class="w-1/2"
            @click="onResetSettings"
          >
            Đặt lại
          </a-button>
          <a-button
            class="w-1/2"
            type="primary"
            @click="onSaveSettings"
          >
            Lưu lại
          </a-button>
        </div>
      </template>
    </oa-drawer>
    <slot />
  </a-card>
</template>

<script setup lang="ts">
import { IconDownload, IconFilterCog, IconReload, IconSettings, IconSearch } from "@tabler/icons-vue";
import { Modal } from 'ant-design-vue'

const route = useRoute()
const { user } = useUserSession()
const props = defineProps({
  tableKey: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  isShowFilter: {
    type: Boolean,
    required: false,
    default: true,
  },
  filterData: {
    type: Object,
    required: false,
    default: () => {},
  },
  filterWidth: {
    type: Number,
    default: 350,
  },
  settingsWidth: {
    type: Number,
    default: 350,
  },
  exportData: {
    type: Array,
    default: () => [],
  },
  exportFileName: {
    type: String,
    default: () => 'data.xlsx',
  },
  exportSheetName: {
    type: String,
    default: () => 'Data',
  },
})
const emits = defineEmits(['changeFilter', 'refresh', 'search'])
const xlsxData = computed(() => props.exportData)
const { $dayjs } = useNuxtApp()
const searchText = ref('')
const timer = ref<number | null>(null)

const onSearch = () => {
  if (timer.value) {
    clearTimeout(timer.value)
  }

  timer.value = setTimeout(() => {
    emits('search', searchText.value) 
  }, 500)
}
const onRefresh = () => {
  emits('refresh')
}
const onExportExcel = async () => {
  exportToExcel(xlsxData.value, props.exportSheetName, $dayjs().format('YYYY-MM-DD-HHmmss') + '-' + props.exportFileName)
}
const openSettings = ref<boolean>(false)
const onSaveSettings = () => {}
const onResetSettings = () => {}
const showSettingsDrawer = () => {
  openSettings.value = true
}
const settingsActiveKey = ref('cols')
/* --------------------- Begin Filter --------------------------- */
const openFilter = ref<boolean>(false)

const showFilterDrawer = () => {
  openFilter.value = true
}

const onApplyFilter = () => {
  emits('changeFilter', fData.value)
  openFilter.value = false
}

const onResetFilter = () => {
  emits('changeFilter', deepReset({ ...fData.value }))
}

const fData = computed(() => props.filterData ? props.filterData : {})
const allFilters = ref(JSON.parse(localStorage.getItem('filters') as string) || {})

// Tạo filterId theo path của route hiện tại
const filterId = (user.value?.username ?? '') + route.path.split('/').join('_') + '_' + props.tableKey
if (allFilters.value[filterId] === undefined) {
  allFilters.value[filterId] = []
}
const selectedFilter = ref()
const filterItems = computed(() => allFilters.value[filterId])
const saveFilter = () => {
  let itemId = selectedFilter.value
  if (!itemId) {
    itemId = 'item_' + allFilters.value[filterId].length
  }
  const existItem = allFilters.value[filterId].find(i => i.id === itemId)
  if (existItem !== undefined) {
    existItem.data = fData.value
  }
  else {
    allFilters.value[filterId].push({
      id: itemId,
      name: (new Date().toLocaleString('vi-VN')),
      data: fData.value,
    })
  }
  selectedFilter.value = itemId
  localStorage.setItem('filters', JSON.stringify(allFilters.value))
}
const onSaveFilter = () => {
  Modal.confirm({
    content: 'Bạn muốn lưu bộ lọc?',
    okText: 'Đồng ý',
    cancelText: 'Hủy',
    onOk: () => {
      saveFilter()
    },
  })
}
const onChangeSavedFilter = (value: string) => {
  const localData = allFilters.value[filterId].find(i => i.id === value)?.data ?? deepReset({ ...fData.value })
  emits('changeFilter', localData)
}
/* --------------------- End Filter --------------------------- */
</script>

<style>
.settings-tab .ant-tabs-nav {
  display: none !important;
}
.settings-tab .ant-tabs-content {
  padding-top: 1rem;
}
</style>
