export type TerritoryType = 'REGIONAL_LEVEL' | 'PROVINCE_LEVEL'

export const TERRITORY_TYPES = {
  REGIONAL_LEVEL: 'REGIONAL_LEVEL',
  PROVINCE_LEVEL: 'PROVINCE_LEVEL',
} as const

export const TERRITORY_TYPE_OPTIONS: Array<{ label: string; value: TerritoryType }> = [
  {
    label: 'Cấp miền',
    value: TERRITORY_TYPES.REGIONAL_LEVEL,
  },
  {
    label: 'Cấp tỉnh/ TP',
    value: TERRITORY_TYPES.PROVINCE_LEVEL,
  },
]

export const getTerritoryTypeLabel = (value: TerritoryType | string | null | undefined): string => {
  if (!value) return ''
  const option = TERRITORY_TYPE_OPTIONS.find((opt) => opt.value === value)
  return option?.label || ''
}

