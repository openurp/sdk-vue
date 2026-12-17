import type { CacheReadResult, LocalCacheEntry } from './localCache'

/** 与 localCache 相同的条目结构，但存放在 sessionStorage：关闭标签页即失效。 */
export function readSessionCache<T>(key: string, now = Date.now()): CacheReadResult<T> {
  if (typeof sessionStorage === 'undefined') return { entry: null, expired: true }
  const raw = sessionStorage.getItem(key)
  if (!raw) return { entry: null, expired: true }

  try {
    const entry = JSON.parse(raw) as LocalCacheEntry<T>
    if (!Array.isArray(entry.items)) return { entry: null, expired: true }
    return {
      entry,
      expired: !entry.expiresAt || entry.expiresAt <= now,
    }
  } catch {
    sessionStorage.removeItem(key)
    return { entry: null, expired: true }
  }
}

export function writeSessionCache<T>(key: string, entry: LocalCacheEntry<T>) {
  if (typeof sessionStorage === 'undefined') return false
  try {
    sessionStorage.setItem(key, JSON.stringify(entry))
    return true
  } catch {
    return false
  }
}

export function removeSessionCache(key: string) {
  if (typeof sessionStorage === 'undefined') return
  sessionStorage.removeItem(key)
}
