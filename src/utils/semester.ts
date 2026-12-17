import type { Semester } from '../types'

export function formatSemester(semester?: Semester | null) {
  if (!semester) return ''
  const schoolYear = String(semester.schoolYear || '').replace(/学年$/, '')
  return schoolYear ? `${schoolYear}学年 ${formatSemesterTerm(semester.name)}` : formatSemesterTerm(semester.name)
}

export function formatSemesterName(semester?: Pick<Semester, 'name'> | null) {
  return formatSemesterTerm(semester?.name)
}

/** 格式化学期名称片段：1 → 第1学期，上 → 上学期，第一学期保持原样。 */
export function formatSemesterTerm(name?: string | number | null) {
  const text = String(name ?? '').trim()
  if (!text) return ''
  if (/^第[0-9一二三四五六七八九十]+学期$/.test(text)) return text
  if (/^\d+$/.test(text)) return `第${Number(text)}学期`
  if (/^\d+学期$/.test(text)) return `第${Number.parseInt(text, 10)}学期`
  if (/^[一二三四五六七八九十]+学期$/.test(text)) return `第${text}`
  if (/^[一二三四五六七八九十]+$/.test(text)) return `第${text}学期`
  if (text === '上' || text === '下') return `${text}学期`
  if (text === '春') return '春季学期'
  if (text === '秋') return '秋季学期'
  if (text.endsWith('学期')) return text
  return `${text}学期`
}

/** 格式化后端已拼好的学期文本：`2024-2025 1` → `2024-2025学年 第1学期`。 */
export function formatSemesterLabel(value?: string | number | null) {
  const text = String(value ?? '').trim()
  if (!text) return ''
  const matched = text.match(/^(\d{4}-\d{4})\s*(?:学年)?\s*(.*)$/)
  if (!matched) return formatSemesterTerm(text)
  const term = formatSemesterTerm(matched[2])
  return term ? `${matched[1]}学年 ${term}` : `${matched[1]}学年`
}

export function formatSemesterRange(semester: Semester) {
  const begin = formatShortDate(semester.beginOn || semester.begin_on)
  const end = formatShortDate(semester.endOn || semester.end_on)
  return begin && end ? `${begin} ~ ${end}` : ''
}

export function resolveCurrentSemester(options: Semester[], today = new Date()) {
  const date = new Date(today)
  date.setHours(0, 0, 0, 0)
  return options.find((semester) => {
    const begin = parseSemesterDate(semester.beginOn || semester.begin_on)
    const end = parseSemesterDate(semester.endOn || semester.end_on, true)
    return begin && end && date >= begin && date <= end
  })
}

export function resolveDefaultSemester(options: Semester[], storedSemesterId?: string | number | null) {
  if (storedSemesterId !== undefined && storedSemesterId !== null && storedSemesterId !== '') {
    const matched = options.find((semester) => String(semester.id) === String(storedSemesterId))
    if (matched) return matched
  }
  return resolveCurrentSemester(options) || resolveNearestSemester(options) || options[0] || null
}

export function resolveNearestSemester(options: Semester[], today = new Date()) {
  const date = new Date(today)
  date.setHours(0, 0, 0, 0)
  const time = date.getTime()

  return options
    .map((semester) => {
      const begin = parseSemesterDate(semester.beginOn || semester.begin_on)
      const end = parseSemesterDate(semester.endOn || semester.end_on, true)
      const distances = [begin, end]
        .filter((value): value is Date => Boolean(value))
        .map((value) => Math.abs(value.getTime() - time))
      return {
        semester,
        distance: distances.length > 0 ? Math.min(...distances) : Number.POSITIVE_INFINITY,
      }
    })
    .sort((a, b) => a.distance - b.distance)[0]?.semester || null
}

export function parseSemesterDate(value: string | undefined, endOfDay = false) {
  if (!value) return null
  const matched = value.match(/^(\d{4})-(\d{2})-(\d{2})/)
  if (!matched) return null
  const date = new Date(Number(matched[1]), Number(matched[2]) - 1, Number(matched[3]))
  if (Number.isNaN(date.getTime())) return null
  if (endOfDay) date.setHours(23, 59, 59, 999)
  return date
}

function formatShortDate(value: string | undefined) {
  const matched = value?.match(/^\d{4}-(\d{2})-(\d{2})/)
  return matched ? `${matched[1]}-${matched[2]}` : ''
}
