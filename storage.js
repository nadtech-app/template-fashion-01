const storagePrefix = 'se_28_'

export function readStored(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(storagePrefix + key)) ?? fallback
  } catch {
    return fallback
  }
}

export function writeStored(key, value) {
  try {
    localStorage.setItem(storagePrefix + key, JSON.stringify(value))
  } catch {
    // Keep the current session usable when storage is unavailable.
  }
}

export function saveRecord(key, record, limit) {
  const records = readStored(key, [])
  writeStored(
    key,
    [record, ...(Array.isArray(records) ? records : [])].slice(0, limit),
  )
}

export function makeCode(prefix) {
  const now = new Date()
  const date = [now.getFullYear() % 100, now.getMonth() + 1, now.getDate()]
    .map((part) => String(part).padStart(2, '0'))
    .join('')
  return `#${prefix}-${date}-${Math.floor(1000 + Math.random() * 9000)}`
}

export const formatPrice = (amount) => `${amount.toLocaleString('vi-VN')}₫`

export const normalize = (value) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[-_/]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
