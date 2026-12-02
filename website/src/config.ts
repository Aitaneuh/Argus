/** Where the project lives, and where Delta (which runs Argus in the browser) is. */
export const REPO_URL = 'https://github.com/Aitaneuh/Argus'
export const RELEASES_URL = `${REPO_URL}/releases`
export const DELTA_URL = (import.meta.env.VITE_DELTA_URL ?? 'https://delta.aitaneuh.com').replace(
  /\/+$/,
  '',
)

/** Delta's page for playing a version of Argus in the browser. */
export const playUrl = (version?: string) =>
  `${DELTA_URL}/tools/argus${version ? `?level=${encodeURIComponent(version)}` : ''}`
