import { describe, it, expect } from 'vitest'
import { selectFeaturedRepos } from './api'

const repo = (overrides) => ({
  id: Math.random(),
  name: 'repo',
  description: 'Something I built',
  html_url: 'https://github.com/tcaken/repo',
  stargazers_count: 0,
  fork: false,
  archived: false,
  ...overrides,
})

describe('selectFeaturedRepos', () => {
  it('drops forks, archived repos, undescribed repos and the profile repo', () => {
    const repos = [
      repo({ name: 'keep' }),
      repo({ name: 'forked', fork: true }),
      repo({ name: 'old', archived: true }),
      repo({ name: 'no-desc', description: null }),
      repo({ name: 'blank-desc', description: '   ' }),
      repo({ name: 'TCaken' }),
    ]
    expect(selectFeaturedRepos(repos, { username: 'tcaken' }).map((r) => r.name)).toEqual(['keep'])
  })

  it('keeps the original order and caps at the limit', () => {
    const repos = ['a', 'b', 'c', 'd'].map((name) => repo({ name }))
    expect(selectFeaturedRepos(repos, { username: 'tcaken', limit: 3 }).map((r) => r.name)).toEqual(['a', 'b', 'c'])
  })
})
