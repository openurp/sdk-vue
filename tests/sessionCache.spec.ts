import { describe, expect, it } from 'vitest'
import { defaultCacheTtl, readLocalCache, writeLocalCache } from '../src/cache/localCache'
import { readSessionCache, removeSessionCache, writeSessionCache } from '../src/cache/sessionCache'

const key = 'openurp.session-cache.test'

describe('sessionCache', () => {
  it('写入后可读，未过期返回 items', () => {
    const now = Date.now()
    writeSessionCache(key, {
      version: 1,
      fetchedAt: now,
      expiresAt: now + defaultCacheTtl,
      items: [1, 2],
    })
    const result = readSessionCache<number>(key, now)
    expect(result.expired).toBe(false)
    expect(result.entry?.items).toEqual([1, 2])
  })

  it('过期后标记 expired，并可移除', () => {
    const now = Date.now()
    writeSessionCache(key, {
      version: 1,
      fetchedAt: now - defaultCacheTtl * 2,
      expiresAt: now - defaultCacheTtl,
      items: [1],
    })
    expect(readSessionCache<number>(key, now).expired).toBe(true)
    removeSessionCache(key)
    expect(readSessionCache<number>(key, now).entry).toBeNull()
  })

  it('与 localStorage 隔离', () => {
    const now = Date.now()
    writeLocalCache(key, {
      version: 1,
      fetchedAt: now,
      expiresAt: now + defaultCacheTtl,
      items: ['local'],
    })
    expect(readSessionCache<string>(key, now).entry).toBeNull()
  })
})
