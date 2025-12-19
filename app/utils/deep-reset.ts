const deepReset = (obj: any): any => {
  if (Array.isArray(obj)) return null

  if (obj !== null && typeof obj === 'object') {
    return Object.fromEntries(
      Object.keys(obj).map(key => [key, deepReset(obj[key])]),
    )
  }

  return null
}

export default deepReset
