<template>
  <NuxtLoadingIndicator />
  <NuxtLayout>
    <PageHeader
      v-if="config"
      :title="pageTitle"
      :menu-items="menuItems"
      :breadcrumb="breadcrumbs"
    />
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
import { navigationTree } from "./config";
const route = useRoute();

const { getUser } = useAppAuth();
await getUser();

interface NavigationItem {
  id: string;
  label: string;
  to: string;
  isActive?: boolean;
  children?: NavigationItem[];
}

const getNavigationConfig = () => {
  const pathParts = route.path.split("/").filter(Boolean);
  if (pathParts.length === 0) return null;

  const moduleName = pathParts[0];
  const moduleConfig = navigationTree[moduleName];
  if (!moduleConfig) return null;

  if (pathParts.length === 1) {
    if (moduleConfig.title && moduleConfig.baseBreadcrumbs && moduleConfig.menuItems) {
      return {
        title: moduleConfig.title,
        breadcrumbs: moduleConfig.baseBreadcrumbs,
        menuItems: moduleConfig.menuItems,
      };
    }
    return null;
  }

  const subModule = pathParts[1];
  if (pathParts.length === 2) {
    const currentConfig = moduleConfig[subModule];

    if (!currentConfig) return null;

    return {
      title: currentConfig.title,
      breadcrumbs: currentConfig.baseBreadcrumbs,
      menuItems: currentConfig.menuItems,
    };
  }

  const subSubModule = pathParts[2];
  if (pathParts.length >= 3) {
    const level2Config = moduleConfig[subModule];
    if (!level2Config) return null;

    const currentConfig = level2Config.children?.[subSubModule];
    if (!currentConfig) return null;

    return {
      title: currentConfig.title,
      breadcrumbs: currentConfig.baseBreadcrumbs,
      menuItems: currentConfig.menuItems,
    };
  }

  return null;
};

const setActiveItems = (items: NavigationItem[]): NavigationItem[] => {
  return items.map((item) => ({
    ...item,
    isActive: route.path === item.to,
    children: item.children ? setActiveItems(item.children) : undefined,
  }));
};

const config = computed(() => getNavigationConfig());

const pageTitle = computed(() => config.value?.title || "");
const breadcrumbs = computed(() => config.value?.breadcrumbs || []);
const menuItems = computed(() =>
  config.value ? setActiveItems(config.value.menuItems) : []
);
</script>
