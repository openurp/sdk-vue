import { beforeEach, describe, expect, it } from 'vitest'
import { baseDataUrl, getBaseDataApiPath, setBaseDataApiPath } from '../src/api/baseData'

describe('base data api path', () => {
  beforeEach(() => {
    setBaseDataApiPath('/api/base')
  })

  it('uses /api/base by default', () => {
    expect(getBaseDataApiPath()).toBe('/api/base')
    expect(baseDataUrl('/context/projects.json')).toBe('/api/base/context/projects.json')
  })

  it('applies the configured module prefix', () => {
    setBaseDataApiPath('/api/edu/grade/')
    expect(getBaseDataApiPath()).toBe('/api/edu/grade')
    expect(baseDataUrl('/semesters/1.json')).toBe('/api/edu/grade/semesters/1.json')
  })

  it('lets a per-call prefix override the configured value', () => {
    setBaseDataApiPath('/api/edu/grade')
    expect(baseDataUrl('/code/1/exam-defer-reasons.json', '/api/edu/exam'))
      .toBe('/api/edu/exam/code/1/exam-defer-reasons.json')
  })
})
