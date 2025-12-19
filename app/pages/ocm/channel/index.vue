<template>
  <div class="flex flex-col gap-4">
    <channel-list @change-channel-id="handleChangeChannelId" />
    <channel-org-list :channel-id="channelId" />
  </div>
</template>

<script setup lang="ts">
import ChannelList from "../../../components/ocm/channel/ChannelList.vue";
import ChannelOrgList from "../../../components/ocm/channel/ChannelOrgList.vue";

definePageMeta({
  layout: "default",
  middleware: ['authenticated']
});

useSeoMeta({
  title: 'Quản lý kênh bán'
});

const channelId = ref(0)

const handleChangeChannelId = (value: number) => {
  channelId.value = value
};
</script>
