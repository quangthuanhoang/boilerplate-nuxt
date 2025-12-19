<template>
  <div
    class="bg-white -mx-4 mb-4 -mt-4"
  >
    <a-page-header
      :title="title"
      :sub-title="subTitle"
      :breadcrumb="{ routes: routes, itemRender: itemRender }"
      class="py-2!"
    >
      <template #extra>
        <a-dropdown
          v-if="items.length > 0"
          class="w-60"
        >
          <a-button
            class="mx-4! flex! items-center justify-between"
          >
            <span>{{ activatedItem.label }}</span>
            <span class="ml-2">
              <DownOutlined />
            </span>
          </a-button>
          <template #overlay>
            <a-menu
              @click="handleMenuClick"
            >
              <template v-for="item in items">
                <!-- Menu item không có children -->
                <a-menu-item
                  v-if="!item.children || item.children.length === 0"
                  :key="item.id"
                  :data-to="item.to"
                >
                  {{ item.label }}
                </a-menu-item>

                <!-- Submenu nếu có children -->
                <a-sub-menu
                  v-else
                  :key="item.id+'-'+item.children.length"
                  :title="item.label"
                >
                  <a-menu-item
                    v-for="child in item.children"
                    :key="child.id"
                    :data-to="child.to"
                  >
                    {{ child.label }}
                  </a-menu-item>
                </a-sub-menu>
              </template>
            </a-menu>
          </template>
        </a-dropdown>
      </template>
    </a-page-header>
  </div>
</template>

<script setup lang="ts">
import { DownOutlined } from '@ant-design/icons-vue'

interface Route {
  path: string
  breadcrumbName: string
  children?: Array<{
    path: string
    breadcrumbName: string
  }>
}

interface MenuItem {
  id: string
  label: string
  to: string
  isActive?: boolean
  children?: MenuItem[]
}

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  subTitle: {
    type: String,
    required: false,
    default: '',
  },
  breadcrumb: {
    type: Array,
    default: () => [],
  },
  menuItems: {
    type: Array,
    default: () => [],
  },
})

const router = useRouter()
const routes = computed<Route[]>(() => {
  return props.breadcrumb as Route[];
});
const items: ComputedRef<MenuItem[]> = computed(() => (props.menuItems as MenuItem[]))
const activatedItem = computed(() => items.value.find(item => item.isActive) ?? items.value[0])

const itemRender = ({ route, params, routes, paths }) => {
  return h('a', { href: route.path }, route.breadcrumbName)
}

const handleMenuClick = ({ key }) => {
  const findMenuItem = (items: MenuItem[], targetKey: string): MenuItem | null => {
    for (const item of items) {
      if (item.id === targetKey) {
        return item
      }
      if (item.children) {
        const found = findMenuItem(item.children, targetKey)
        if (found) return found
      }
    }
    return null
  }

  const menuItem = findMenuItem(items.value, key)

  if (menuItem?.to) {
    router.push(menuItem.to)
  }
  else {
    console.warn('No route found for menu item:', key)
  }
}
</script>

<style>
.ant-page-header-content {
  padding-top: 0!important;
}
</style>
