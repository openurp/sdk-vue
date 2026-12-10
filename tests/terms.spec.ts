import { describe, expect, it } from 'vitest'
import { formatTermNumbers, formatTermRanges } from '../src/utils/terms'

describe('term utils', () => {
  it('将连续学期序号压缩为区间', () => {
    expect(formatTermRanges([6, 7, 8])).toBe('6-8')
    expect(formatTermRanges([1, 2, 3, 4, 5, 6])).toBe('1-6')
    expect(formatTermRanges([3, 4])).toBe('3-4')
  })

  it('忽略输入顺序与重复项', () => {
    expect(formatTermRanges([4, 1, 3, 2, 6, 5])).toBe('1-6')
    expect(formatTermRanges([2, 2, 3])).toBe('2-3')
  })

  it('保留不连续区间', () => {
    expect(formatTermRanges([1, 2, 3, 5, 6, 8])).toBe('1-3、5-6、8')
  })

  it('过滤无效序号并使用默认空文案', () => {
    expect(formatTermRanges([0, -1, 2.5, Number.NaN])).toBe('—')
    expect(formatTermRanges([])).toBe('—')
    expect(formatTermNumbers([], '不限')).toBe('不限')
    expect(formatTermNumbers([1, 2, 3], '不限')).toBe('1-3')
  })
})
