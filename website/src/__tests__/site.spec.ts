import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
import { VERSIONS, LATEST, engineAsset, formatSize } from '@/data/versions'
import { playUrl } from '@/config'
import { routes } from '@/router'
import VersionsPage from '@/pages/VersionsPage.vue'

describe('versions', () => {
  it('are newest first, every one with a release and a Windows build', () => {
    const numbers = VERSIONS.map((version) => Number(version.tag.slice(1)))
    expect(numbers).toEqual([...numbers].sort((a, b) => b - a))
    for (const version of VERSIONS) {
      expect(version.release, version.tag).not.toBeNull()
      expect(engineAsset(version)?.name).toBe(`argus_${version.tag}_x64.exe`)
    }
  })

  it('get stronger with every rated version', () => {
    const rated = VERSIONS.filter((version) => version.sts)
    expect(LATEST.sts).not.toBeNull()
    for (let index = 1; index < rated.length; index++) {
      expect(rated[index - 1]!.sts!.elo).toBeGreaterThan(rated[index]!.sts!.elo)
    }
  })

  it('formats file sizes', () => {
    expect(formatSize(4589947)).toBe('4.4 MB')
    expect(formatSize(486656)).toBe('475 KB')
  })
})

describe('links to Delta', () => {
  it('open the Play Argus page on the chosen version', () => {
    expect(playUrl('v4')).toBe('https://delta.aitaneuh.com/tools/argus?level=v4')
    expect(playUrl()).toBe('https://delta.aitaneuh.com/tools/argus')
  })

  it('are on every version of the versions page', async () => {
    const router = createRouter({ history: createMemoryHistory(), routes })
    router.push('/versions')
    await router.isReady()
    const wrapper = mount(VersionsPage, { global: { plugins: [router] } })
    const links = wrapper.findAll('a').map((link) => link.attributes('href'))
    for (const version of VERSIONS) expect(links).toContain(playUrl(version.tag))
  })
})
