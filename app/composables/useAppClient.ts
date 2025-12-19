export const useAppClient = () => {
  const appClient = useAppClientStore()

  const getItems = async () => {
    if (!appClient.items.length) {
      await appClient.fetchAppClients()
    }
    return appClient.items
  }

  return { getItems }
}
