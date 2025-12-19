<template>
  <a-modal
    :open="visible"
    title="Xác nhận bỏ gán"
    centered
    :confirm-loading="deleting"
    ok-text="Có"
    cancel-text="Không"
    @ok="$emit('confirm')"
    @cancel="$emit('close')"
  >
    <p>
      Bạn có chắc chắn muốn bỏ gán tổ chức "
      <strong>{{ deleteRecord?.organizationName || deleteRecord?.name }}</strong>
      " khỏi vùng thị trường "
      <strong>{{ deleteRecord?.territoryName }}</strong>
      "?
    </p>
  </a-modal>
</template>

<script setup lang="ts">
interface Props {
  visible: boolean
  deleting: boolean
  deleteRecord: any | null
}

defineProps<Props>()

defineEmits<{
  confirm: []
  close: []
}>()
</script>

