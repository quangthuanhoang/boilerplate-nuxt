<template>
  <a-menu
    id="left-side-menu"
    v-model:open-keys="openKeys"
    v-model:selected-keys="selectedKeys"
    class="w-full border-0!"
    mode="inline"
    theme="dark"
    :style="{ background: 'transparent' }"
    :items="items"
    @click="handleClick"
  />
</template>

<script setup lang="ts">
import type { MenuProps, ItemType } from 'ant-design-vue'
import { HomeOutlined } from '@ant-design/icons-vue'
import type { RouteLocationRaw } from 'vue-router'

const props = defineProps({
  current: {
    type: String,
    default: 'home',
  },
  menuItems: {
    type: Array,
    required: false,
    default: () => [
      {
        label: 'Trang chủ',
        key: 'home',
        icon: HomeOutlined,
      },
    ],
  },
})

const emit = defineEmits(['click'])
const route = useRoute()
const openKeys = ref<string[]>([])
const selectedKeys = ref<string[]>([props.current])
const items = computed<ItemType[]>(() => formatItems(props.menuItems))

const handleClick: MenuProps['onClick'] = (e) => {
  emit('click', e)
}

const syncMenuState = () => {
  const match = findMatch(props.menuItems, route)
  if (!match) return
  selectedKeys.value = match.selected.length ? match.selected : [props.current]
  openKeys.value = match.open.length ? match.open : openKeys.value
}

const normalizePath = (path?: string) => {
  if (!path) return ''
  if (path === '/') return '/'
  return path.replace(/\/+$/, '')
}

const getMatchScore = (item: any, currentRoute: ReturnType<typeof useRoute>) => {
  let score = 0
  const routeTarget = item.route as RouteLocationRaw | undefined
  const currentPath = normalizePath(currentRoute.path || '')

  if (routeTarget) {
    if (typeof routeTarget === 'string') {
      const targetPath = normalizePath(routeTarget)
      if (currentPath === targetPath) score = Math.max(score, 200 + targetPath.length)
      else if (currentPath.startsWith(`${targetPath}/`)) score = Math.max(score, 50 + targetPath.length)
    } else if (typeof routeTarget === 'object') {
      if ('path' in routeTarget && routeTarget.path) {
        const targetPath = normalizePath(routeTarget.path as string)
        if (currentPath === targetPath) score = Math.max(score, 200 + targetPath.length)
        else if (currentPath.startsWith(`${targetPath}/`)) score = Math.max(score, 50 + targetPath.length)
      }
      if ('name' in routeTarget && routeTarget.name) {
        if (currentRoute.name === routeTarget.name) score = Math.max(score, 300)
      }
    }
  }

  if (item.key && currentRoute.name === item.key) {
    score = Math.max(score, 100)
  }

  return score
}

const findMatch = (menuItems: any[], currentRoute: ReturnType<typeof useRoute>, parents: string[] = []) => {
  let best: { selected: string[]; open: string[]; score: number } | null = null

  for (const item of menuItems) {
    const itemKey = item.key as string | undefined
    const hasChildren = Array.isArray(item.children) && item.children.length
    const nextParents = itemKey ? [...parents, itemKey] : parents

    if (hasChildren) {
      const child = findMatch(item.children, currentRoute, nextParents)
      if (child && (!best || child.score > best.score)) {
        best = child
      }
    }

    const score = getMatchScore(item, currentRoute)
    if (score > 0 && (!best || score > best.score)) {
      best = { selected: itemKey ? [itemKey] : [], open: parents, score }
    }
  }
  return best
}

const formatItems = (list: any[]): ItemType[] =>
  list.map((item) => {
    const formatted: any = { ...item }
    if (formatted.icon && typeof formatted.icon !== 'string') {
      formatted.icon = h(formatted.icon)
    }
    if (formatted.children) {
      formatted.children = formatItems(formatted.children)
    }
    return formatted
  })

watch(
  () => route.fullPath,
  () => syncMenuState(),
  { immediate: true },
)

watch(
  () => props.menuItems,
  () => syncMenuState(),
  { deep: true },
)
</script>
