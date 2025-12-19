<template>
  <a-dropdown>
    <div class="group cursor-pointer flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 hover:bg-gray-100">
      <IconUser
          class="bell-icon text-xl text-primary transition-colors duration-300 group-hover:text-[#0064D1]"/>
    </div>
    <template #overlay>
      <a-menu>
        <a-menu-item-group>
          <div class="flex items-center gap-3 w-full mb-3">
            <a-avatar
                shape="circle"
                size="large"
                class="uppercase text-primary"
                style="border-color: #87d068;border-width:2px;background-color: transparent;color:#253264;"
            >
              {{ user?.userName?.slice(0, 1) }}
            </a-avatar>
            <div>
              <div class="text-sm font-bold">
                {{ user?.fullName ?? user?.userName }}
              </div>
              <div class="text-xs">{{ user?.email }}</div>
            </div>
          </div>
        </a-menu-item-group>
        <a-menu-divider/>
        <a-menu-item @click="handleOpenModal">
          <div class="flex items-center gap-2">
            <IconUser size="16"/>
            <span>Thông tin tài khoản</span>
          </div>
        </a-menu-item>
        <a-menu-item @click="showModalChangePassword = true">
          <div class="flex items-center gap-2">
            <IconLockPassword size="16"/>
            <span>Đổi mật khẩu</span>
          </div>
        </a-menu-item>
        <a-menu-divider/>
        <a-menu-item-group>
          <div class="mb-2">
            <a-button class="w-full flex! items-center justify-center gap-2" @click="handleLogout">
              <IconLogout size="16" />
              <span>Đăng xuất</span>
            </a-button>
          </div>
        </a-menu-item-group>
      </a-menu>
    </template>
  </a-dropdown>


  <oa-drawer
    placement="right"
    :open="visible"
    @close="onClose"
  >
    <template #title>
      <span class="text-base uppercase">Thông tin tài khoản</span>
    </template>
    <section class="font-semibold">
      <a-row
          :gutter="16"
          class="mb-6"
      >
        <a-col :span="10">
          <span>Họ và tên:</span>
        </a-col>
        <a-col>
          <span class="flex truncate">{{ user?.fullName }}</span>
        </a-col>
      </a-row>
      <a-row
        :gutter="16"
        class="mb-6"
      >
        <a-col :span="10">
          <span>Tài khoản:</span>
        </a-col>
        <a-col>
          <span class="flex truncate">{{ user?.userName }}</span>
        </a-col>
      </a-row>

      <a-row
          :gutter="16"
          class="mb-6"
      >
        <a-col :span="10">
          <span>Email:</span>
        </a-col>
        <a-col>
          <span class="flex truncate">{{ user?.email }}</span>
        </a-col>
      </a-row>
      <a-row
          :gutter="16"
          class="mb-6 flex items-center"
      >
        <a-col :span="10">
          <span>Mật khẩu:</span>
        </a-col>
        <a-col>
          <span class="flex truncate">{{ 'trungcd'.replace(/./g, '*') }}</span>
        </a-col>
        <a-col
            :span="5"
            class="flex"
        >
          <IconEdit size="16" class="text-lg cursor-pointer hover:text-primary" @click="showModalChangePassword = true" />
        </a-col>
      </a-row>
      <a-row
        :gutter="16"
        class="mb-6"
      >
        <a-col :span="10">
          <span>Email thông báo:</span>
        </a-col>
        <a-col>
          <span class="flex truncate">{{ user?.email }}</span>
        </a-col>
      </a-row>
      <a-row
        :gutter="16"
        class="mb-6"
      >
        <a-col :span="10">
          <span>Số điện thoại:</span>
        </a-col>
        <a-col>
          <span class="flex truncate">{{ user?.mobile ?? '---' }}</span>
        </a-col>
      </a-row>
    </section>
  </oa-drawer>
  <a-modal
    v-model:open="showModalChangePassword"
    :confirm-loading="loadingSendMail"
    :body-style="{ textAlign: 'center' }"
    :closable="false"
    :centered="true"
    ok-text="Xác nhận"
    cancel-text="Hủy"
    @ok="handleSendMail"
  >
    <h1 style="text-align: center; font-weight: 700; font-size: 20px">
      Thông báo
    </h1>
    <p>Bạn hãy kiểm tra mail để thực hiện thay đổi mật khẩu này!</p>
  </a-modal>
</template>

<script setup lang="ts">
import { message, Modal } from 'ant-design-vue'
import { IconUser, IconLogout, IconLockPassword, IconEdit } from "@tabler/icons-vue";

const { logout, getUser } = useAppAuth()
const user = await getUser()

const visible = ref(false)
const loadingSendMail = ref(false)
const showModalChangePassword = ref(false)

const handleOpenModal = () => {
  visible.value = true
}
const onClose = () => {
  visible.value = false
}
const handleLogout = () => {
  Modal.confirm({
    title: 'Xác nhận đăng xuất',
    content: 'Bạn có thực sự muốn đăng xuất?',
    okText: 'Đăng xuất',
    style: 'top: 80px; font-weight: 600',
    cancelText: 'Hủy',
    onOk: async () => {
      const ok = await logout()
      onClose()
      if (ok) {
        message.success('Đăng xuất thành công!')
        await navigateTo('/auth/login')
      } else {
        message.error('Đã có lỗi xảy ra!')
      }

    },
  })
}
const handleSendMail = async () => {
  loadingSendMail.value = true
  try {
    message.success('Đổi mật khẩu thành công')
  }
  catch (error) {
    message.error(error?.response?.data?.message)
  }
  finally {
    loadingSendMail.value = false
    showModalChangePassword.value = false
  }
}
</script>

<style lang="css">
.name-account {
  .ant-avatar {
    display: flex;
    align-items: center;
    width: 28px;
    height: 28px;
  }
}
</style>
