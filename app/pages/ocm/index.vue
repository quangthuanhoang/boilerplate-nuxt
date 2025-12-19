<script setup lang="ts">
definePageMeta({
  middleware: ['authenticated']
})
navigateTo({name: 'ocm-org'})
</script>
