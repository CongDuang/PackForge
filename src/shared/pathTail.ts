/** 放得下就原样返回；放不下则从开头丢掉字符，并在最前加省略号。 */
export function longestTailThatFits(text: string, fits: (candidate: string) => boolean): string {
  if (fits(text)) return text
  let lo = 1
  let hi = text.length
  let best = text.length > 0 ? `…${text.slice(-1)}` : '…'
  while (lo <= hi) {
    const mid = (lo + hi) >> 1
    const candidate = `…${text.slice(mid)}`
    if (fits(candidate)) {
      best = candidate
      hi = mid - 1
    } else {
      lo = mid + 1
    }
  }
  return best
}
