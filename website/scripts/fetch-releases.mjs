// Reads Argus's releases from GitHub and saves what the website needs in src/data/releases.json:
// each version's date, release page and files. Run before every build, so a new release shows up
// on the site without editing it. Without network, the last saved file is kept.
import { existsSync, writeFileSync } from 'node:fs'

const REPO = 'Aitaneuh/Argus'
const OUT = new URL('../src/data/releases.json', import.meta.url)

try {
  const response = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=100`, {
    headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'argus-website-build' },
  })
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`)
  const releases = (await response.json())
    .filter((release) => !release.draft && !release.prerelease)
    .map((release) => ({
      tag: release.tag_name,
      name: release.name || release.tag_name,
      publishedAt: release.published_at,
      url: release.html_url,
      assets: release.assets.map((asset) => ({
        name: asset.name,
        size: asset.size,
        url: asset.browser_download_url,
      })),
    }))
  writeFileSync(OUT, `${JSON.stringify(releases, null, 2)}\n`)
  console.log(`Saved ${releases.length} releases.`)
} catch (error) {
  if (!existsSync(OUT)) throw error
  console.warn(`Could not read the releases (${error.message}); keeping the saved ones.`)
}
