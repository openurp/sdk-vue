/**
 * 将学期序号压缩为连续区间：1、2、3 → 1-3；1、2、4、5 → 1-2、4-5。
 *
 * 仅接受正整数，重复项会合并，输入顺序不影响结果。
 */
export function formatTermRanges(terms: readonly number[]): string {
  const sorted = [...new Set(terms.filter((term) => Number.isInteger(term) && term > 0))]
    .sort((a, b) => a - b)
  if (!sorted.length) return '—'

  const parts: string[] = []
  let start = sorted[0]
  let end = sorted[0]
  const flush = () => {
    parts.push(start === end ? String(start) : `${start}-${end}`)
  }

  sorted.slice(1).forEach((term) => {
    if (term === end + 1) {
      end = term
      return
    }
    flush()
    start = term
    end = term
  })
  flush()
  return parts.join('、')
}

/** 学期序号文案；没有学期时回退到调用方给出的文案。 */
export function formatTermNumbers(terms: readonly number[], emptyText: string): string {
  return terms.length ? formatTermRanges(terms) : emptyText
}
