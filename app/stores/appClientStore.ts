import { defineStore } from 'pinia'
import { iamService } from '~/services/iamService'

export const useAppClientStore = defineStore('appClientStore', {
  state: () => ({
    items: [] as AppClient[],
  }),
  actions: {
    async fetchAppClients() {
      this.items = await iamService.fetchClients()
    },
  },
})
