<template>
  <client-only>
    <a-config-provider
        :theme="{
        token: {
          colorPrimary: '#203368',
          borderRadius: 8
        },
      }"
    >
      <a-layout has-sider>
        <a-layout-sider
            v-model:collapsed="isMenuCollapsed"
            :trigger="null"
            collapsible
            :collapsed-width="screenWidth > 1024 ? 64 : 44"
            :theme="theme === 'dark' ? 'light' : 'dark'"
            width="300"
            :style="siderStyle"
            :class="[
            'z-1000 hidden transition-all sm:block',
            { 'slide-bar-out': !collapseSideBar && isMenuCollapsed },
          ]"
        >
          <slot name="top-navigation">
            <div :class="[`flex h-16 items-center justify-center px-5 py-2`]">
              <nuxt-link
                  v-if="!isMenuCollapsed"
                  to="/"
              >
                <img
                    :src="`/logo-dark.png`"
                    alt="Tasco Auto"
                    class="h-auto w-2/3"
                >
              </nuxt-link>
              <div class="cursor-pointer">
                <IconLayoutSidebarRightCollapse
                    v-if="isMenuCollapsed"
                    class="trigger text-2xl"
                    color="white"
                    @click="handleCollapseMenu"
                />
                <IconLayoutSidebarRightExpand
                    v-else
                    class="trigger"
                    color="white"
                    style="font-size: 24px"
                    @click="handleCollapseMenu"
                />
              </div>
            </div>
          </slot>
          <slot name="navigation">
            <AppNavigation />
          </slot>
        </a-layout-sider>
        <a-layout
            class="layout-main-content transition-all"
            :class="`layout-${nameRouter?.name?.toString().replace(/[./]/g, '-')} `"
        >
          <slot name="header">
            <AppHeader />
          </slot>
          <slot />
          <slot name="footer">
            <AppFooter />
          </slot>
        </a-layout>
      </a-layout>
    </a-config-provider>
  </client-only>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { IconLayoutSidebarRightCollapse, IconLayoutSidebarRightExpand } from "@tabler/icons-vue";

import { storeToRefs } from 'pinia'
import { useAppSettingsStore } from '~/stores/appSettingsStore'

const { theme } = useToggleTheme()
const appSettingsStore = useAppSettingsStore()
const { isMenuCollapsed, collapseSideBar } = storeToRefs(appSettingsStore)
const nameRouter = useRoute()
const screenWidth = ref(345)
const siderStyle = computed(() => ({
  height: '100vh',
  position: 'sticky',
  top: '0',
  left: '0',
  background: 'linear-gradient(to bottom, #213368, #182544)',
}))
const handleCollapseMenu = () => {
  appSettingsStore.toggleMenuCollapse()
}
onMounted(() => {
  screenWidth.value = window.innerWidth
})
onBeforeMount(() => {
  appSettingsStore.hydrate()
})
</script>
