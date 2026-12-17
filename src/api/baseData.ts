const DEFAULT_BASE_DATA_API_PATH = '/api/base'

let baseDataApiPath = DEFAULT_BASE_DATA_API_PATH

/** Configure the API prefix used by project context, semester and code queries. */
export function setBaseDataApiPath(path?: string | null) {
  baseDataApiPath = normalizeBasePath(path) || DEFAULT_BASE_DATA_API_PATH
}

/** Resolve the API prefix for a request. Per-call value wins over the configured default. */
export function getBaseDataApiPath(override?: string | null) {
  return normalizeBasePath(override) || baseDataApiPath
}

/** Compose a base-data URL, e.g. `/api/edu/grade/semesters/1.json`. */
export function baseDataUrl(path: string, override?: string | null) {
  const base = getBaseDataApiPath(override)
  const suffix = path.startsWith('/') ? path : `/${path}`
  return `${base}${suffix}`
}

function normalizeBasePath(path?: string | null) {
  return (path ?? '').trim().replace(/\/+$/, '')
}
