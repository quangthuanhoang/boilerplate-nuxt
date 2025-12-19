export const useDeviceInfo = () => {
  const deviceInfos = useState('deviceInfos', () => ({
    deviceId: '',
    deviceName: '',
    deviceInfo: '',
  }))

  const getOrCreateDeviceId = () => {
    const key = 'oap_device_id'
    let id = localStorage.getItem(key)
    if (!id) {
      id = crypto.randomUUID()
      localStorage.setItem(key, id)
    }
    return id
  }

  const detectDeviceName = () => {
    const ua = navigator.userAgent.toLowerCase()

    if (/iphone|ipad|ipod/.test(ua)) return 'iOS Device'
    if (/android/.test(ua)) return 'Android Device'
    if (/windows/.test(ua)) return 'Windows PC'
    if (/mac os/.test(ua)) return 'Mac'
    if (/linux/.test(ua)) return 'Linux'

    return 'Unknown Device'
  }

  const loadDeviceInfo = () => {
    if (import.meta.server) return

    deviceInfos.value = {
      deviceId: getOrCreateDeviceId(),
      deviceName: detectDeviceName(),
      deviceInfo: navigator.userAgent,
    }
  }

  onMounted(() => {
    loadDeviceInfo()
  })

  return {
    deviceInfos,
    loadDeviceInfo,
  }
}
