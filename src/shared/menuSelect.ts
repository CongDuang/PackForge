export type OptionMove = 'up' | 'down' | 'home' | 'end'

/** 空列表返回 -1。到头、到尾停住；尚未高亮时，向下从第一项起，向上从最后一项起。 */
export function moveOptionIndex(current: number, move: OptionMove, length: number): number {
  if (length <= 0) return -1
  if (move === 'home') return 0
  if (move === 'end') return length - 1
  if (current < 0) return move === 'down' ? 0 : length - 1
  if (move === 'down') return Math.min(length - 1, current + 1)
  return Math.max(0, current - 1)
}
