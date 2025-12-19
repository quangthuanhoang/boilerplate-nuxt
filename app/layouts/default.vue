<template>
  <MainLayout>
    <template #header>
      <AppHeader :current="'2'" @on-click="e => console.log(e)"/>
    </template>
    <template #navigation>
      <AppNavigation :menu-items="menuItems" :current="current" @click="handleClick"/>
    </template>
    <a-layout class="p-4">
      <slot/>
    </a-layout>
  </MainLayout>
</template>
<script setup lang="ts">
import { IconHome, IconSitemap, IconBuildingStore, IconBusinessplan, IconTarget, IconUsersGroup } from "@tabler/icons-vue"

import type {MenuProps} from "ant-design-vue";

const route = useRoute()
const current = computed(() => route.name as string)
const menuItems = ref([
  {
    label: 'Trang chủ',
    icon: IconHome,
    route: {name: 'index'},
    key: 'index',
  },
  {
    label: 'Tổ chức & Kênh bán',
    key: 'ocm',
    icon: IconSitemap,
    children: [
      {
        label: 'Quản lý tổ chức',
        key: 'org',
        route: '/ocm'
      },
      {
        label: 'Quản lý kênh bán',
        key: 'ocm/channel',
        route: '/ocm/channel'
      },
      {
        label: 'Quản lý đối tác dịch vụ',
        key: 'ocm/spm',
        route: '/ocm/spm'
      },
      {
        label: 'Vùng thị trường',
        key: 'ocm/territory',
        route: '/ocm/territory'
      },
    ],
  },
  {
    label: 'Sản phẩm & Dịch vụ',
    key: 'product-service',
    icon: IconBuildingStore
  },
  {
    label: 'Giá & Chính sách bán hàng',
    key: 'price-sale-policy',
    icon: IconBusinessplan
  },
  {
    label: 'Chỉ tiêu bán hàng',
    key: 'sale-kpi',
    icon: IconTarget,
  },
  {
    label: 'Khách hàng 360',
    key: 'customer-360',
    icon: IconUsersGroup,
  }
])

const handleClick: MenuProps['onClick'] = (e) => {
  if (e.item.route) {
    navigateTo(e.item.route)
  }
}
</script>
