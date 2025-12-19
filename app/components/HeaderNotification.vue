<template>
  <div
    v-click-outside="closeMenu"
    class="relative inline-block"
  >
    <div
      class="notification-bell group cursor-pointer flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 hover:bg-gray-100"
      :class="{ 'bg-blue-50': activeMenu }"
      @click="toggleMenu"
    >
      <a-badge :dot="unreadCount > 0">
        <IconBell
          class="bell-icon text-xl text-primary transition-colors duration-300 group-hover:text-[#0064D1]"
          :class="{
            'animate-[ring_0.6s_ease-in-out]': isRinging,
            'text-[#0064D1]': activeMenu,
          }"
        />
      </a-badge>
    </div>

    <transition
      enter-active-class="transition-all duration-250 ease-out"
      leave-active-class="transition-all duration-250 ease-in"
      enter-from-class="opacity-0 -translate-y-3 scale-95"
      leave-to-class="opacity-0 -translate-y-3 scale-95"
    >
      <div
        v-show="activeMenu"
        class="absolute top-12 right-0 w-96 max-h-[80vh] bg-white rounded-md shadow-2xl overflow-hidden z-50 border border-gray-100"
        @click.stop
      >
        <div class="flex justify-between items-center px-5 pt-3 pb-1 border-b border-gray-100">
          <h3 class="text-xl font-bold m-0">
            Thông báo
          </h3>
          <span
            v-if="unreadCount > 0"
            class="text-sm cursor-pointer text-[#7C7C7C] hover:text-[#5C5C5C] transition-colors"
            @click="markAllAsRead"
          >
            Đánh dấu đã đọc
          </span>
        </div>

        <div class="flex px-4 py-2 bg-gray-50 gap-3">
          <div
            class="px-4 py-1.5 rounded-full text-sm font-medium cursor-pointer transition-all"
            :class="{
              'bg-[#EBF5FF] text-[#0064D1] font-semibold': filter === 'all',
              'text-gray-600 hover:bg-gray-200': filter !== 'all',
            }"
            @click="filter = 'all'"
          >
            Tất cả
          </div>
          <div
            class="px-4 py-1.5 rounded-full text-sm font-medium cursor-pointer transition-all flex items-center gap-2"
            :class="{
              'bg-[#EBF5FF] text-[#0064D1] font-semibold': filter === 'unread',
              'text-gray-600 hover:bg-gray-200': filter !== 'unread',
            }"
            @click="filter = 'unread'"
          >
            Chưa đọc
            <a-badge
              :count="unreadCount"
              class="text-xs"
            />
          </div>
        </div>

        <div
          class="max-h-96 overflow-y-auto"
          @scroll="onScroll"
        >
          <div
            v-for="noti in filteredNotifications"
            :key="noti.id"
            class="flex px-5 py-3.5 border-t border-gray-100 cursor-pointer transition-colors hover:bg-gray-50 first:border-t-0"
            :class="{ 'bg-gray-50 opacity-75': noti.isRead }"
            @click="openDetail(noti)"
          >
            <div class="flex-1 min-w-0 pr-3">
              <div class="font-semibold text-sm truncate">
                {{ noti.title }}
              </div>
              <div class="text-sm text-gray-600 line-clamp-2 mt-1 leading-relaxed">
                {{ noti.content }}
              </div>
              <div class="text-xs text-gray-500 mt-2">
                {{ formatTime(noti.createTime) }}
              </div>
            </div>
            <div
              v-if="!noti.isRead"
              class="w-2.5 h-2.5 bg-[#0064D1] rounded-full self-center shrink-0 animate-pulse"
            />
          </div>

          <div
            v-if="loadingMore"
            class="px-5 py-4"
          >
            <a-skeleton
              active
              :paragraph="{ rows: 3 }"
            />
          </div>

          <div
            v-if="filteredNotifications.length === 0"
            class="text-center py-16 text-gray-500"
          >
            <empty-icon
              :width="80"
              class="mx-auto opacity-60"
            />
            <p class="mt-4 text-sm font-medium">
              Không có thông báo nào
            </p>
          </div>
        </div>
      </div>
    </transition>
  </div>

  <a-modal
    v-model:open="showModal"
    title="Chi tiết thông báo"
    centered
    :footer="null"
    width="560px"
    class="notification-modal"
  >
    <div
      v-if="selectedNoti"
      class="py-4"
    >
      <h4 class="text-xl font-bold text-gray-800 mb-3">
        {{ selectedNoti.title }}
      </h4>
      <p class="text-gray-700 leading-relaxed text-base whitespace-pre-wrap">
        {{ selectedNoti.content }}
      </p>
      <div class="mt-6 pt-4 border-t border-gray-200">
        <p class="text-sm text-gray-500">
          <IconClock size="14" class="mr-1" />
          {{ new Date(selectedNoti.createTime).toLocaleString("vi-VN") }}
        </p>
      </div>
    </div>
  </a-modal>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { message } from 'ant-design-vue'
import { IconBell, IconClock } from '@tabler/icons-vue'

const notifications = ref([
  {
    id: 1,
    title: 'Dự án "Cầu vượt mới" đã được duyệt',
    content: 'Chúc mừng! Đề xuất của bạn đã được phê duyệt bởi Ban Giám đốc.',
    createTime: '2025-12-03 14:30',
    isRead: false,
  },
  {
    id: 2,
    title: 'Yêu cầu thẩm định mới',
    content: 'Phòng Kế hoạch - Đầu tư vừa gửi yêu cầu thẩm định hồ sơ dự án X.',
    createTime: '2025-12-03 10:15',
    isRead: false,
  },
  {
    id: 3,
    title: 'Báo cáo tổng hợp tháng 11 đã sẵn sàng',
    content: 'Bạn có thể xem báo cáo chi tiết trong mục Báo cáo → Tổng hợp.',
    createTime: '2025-12-02 16:45',
    isRead: true,
  },
  {
    id: 4,
    title: 'Nhắc nhở: Nộp báo cáo tiến độ',
    content: 'Hạn cuối nộp báo cáo tiến độ dự án là ngày 05/12/2025.',
    createTime: '2025-12-02 09:00',
    isRead: false,
  },
])

for (let i = 5; i <= 25; i++) {
  notifications.value.push({
    id: i,
    title: `Thông báo mẫu #${i}`,
    content: `Đây là nội dung chi tiết của thông báo số ${i}. Dùng để kiểm tra giao diện và cuộn trang.`,
    createTime: `2025-11-${30 - (i % 30)} 1${i % 6}:00`,
    isRead: Math.random() > 0.35,
  })
}

const activeMenu = ref(false)
const isRinging = ref(false)
const filter = ref<'all' | 'unread'>('all')
const loadingMore = ref(false)
const showModal = ref(false)
const selectedNoti = ref<any>(null)

const unreadCount = computed(() => notifications.value.filter(n => !n.isRead).length)

const filteredNotifications = computed(() => {
  return filter.value === 'unread'
    ? notifications.value.filter(n => !n.isRead)
    : notifications.value
})

const toggleMenu = () => {
  activeMenu.value = !activeMenu.value
  if (activeMenu.value) ringBell()
}

const closeMenu = () => {
  activeMenu.value = false
}

const ringBell = () => {
  isRinging.value = true
  setTimeout(() => (isRinging.value = false), 600)
}

const markAllAsRead = () => {
  notifications.value.forEach(n => (n.isRead = true))
  ringBell()
  message.success('Đã đánh dấu tất cả là đã đọc')
}

const openDetail = (noti: any) => {
  if (!noti.isRead) {
    noti.isRead = true
    ringBell()
  }
  selectedNoti.value = noti
  showModal.value = true
  activeMenu.value = false
}

const onScroll = (e: Event) => {
  const el = e.target as HTMLElement
  if (el.scrollTop + el.clientHeight >= el.scrollHeight - 100 && !loadingMore.value) {
    loadingMore.value = true
    setTimeout(() => {
      const startId = notifications.value.length + 1
      for (let i = 0; i < 8; i++) {
        notifications.value.push({
          id: startId + i,
          title: `Thông báo mới #${startId + i}`,
          content: 'Thông báo được tải thêm khi bạn cuộn xuống cuối danh sách.',
          createTime: new Date().toLocaleString('vi-VN'),
          isRead: false,
        })
      }
      loadingMore.value = false
    }, 1200)
  }
}

const formatTime = (time: string) => {
  const date = new Date(time.replace(' ', 'T'))
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const minutes = Math.floor(diff / 60000)

  if (minutes < 1) return 'Vừa xong'
  if (minutes < 60) return `${minutes} phút trước`
  if (minutes < 1440) return `${Math.floor(minutes / 60)} giờ trước`
  if (minutes < 4320) return `${Math.floor(minutes / 1440)} ngày trước`
  return date.toLocaleDateString('vi-VN')
}

onMounted(() => {
  if (!document.body.hasAttribute('data-click-outside-registered')) {
    const handler = (event: MouseEvent) => {
      const elements = document.querySelectorAll('[data-click-outside]')
      elements.forEach((el) => {
        if (!el.contains(event.target as Node)) {
          el.dispatchEvent(new CustomEvent('click-outside'))
        }
      })
    }
    document.addEventListener('click', handler)
    document.body.setAttribute('data-click-outside-registered', 'true')
  }
})

const vClickOutside = {
  mounted(el: any, binding: any) {
    el.clickOutsideHandler = (event: MouseEvent) => {
      if (!(el === event.target || el.contains(event.target))) {
        binding.value()
      }
    }
    document.addEventListener('click', el.clickOutsideHandler)
  },
  unmounted(el: any) {
    document.removeEventListener('click', el.clickOutsideHandler)
  },
}
</script>

<style scoped>
@keyframes ring {
  0%,
  100% {
    transform: rotate(0deg);
  }
  15% {
    transform: rotate(15deg);
  }
  30% {
    transform: rotate(-12deg);
  }
  45% {
    transform: rotate(10deg);
  }
  60% {
    transform: rotate(-8deg);
  }
  75% {
    transform: rotate(6deg);
  }
  90% {
    transform: rotate(-4deg);
  }
}

.bell-icon.ringing {
  animation: ring 0.8s ease-in-out;
}

.z-50 {
  z-index: 9999;
}
</style>
