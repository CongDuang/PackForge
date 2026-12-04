export type DateTimeParts = 'date' | 'time' | 'datetime'

/** 本地时区。date = yyyy-MM-dd，time = HH:mm:ss，datetime 两者用空格连接。 */
export function formatDateTime(value: Date | number, parts: DateTimeParts = 'datetime'): string {
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  const day = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')
  const time = [
    String(date.getHours()).padStart(2, '0'),
    String(date.getMinutes()).padStart(2, '0'),
    String(date.getSeconds()).padStart(2, '0'),
  ].join(':')
  if (parts === 'date') return day
  if (parts === 'time') return time
  return `${day} ${time}`
}
