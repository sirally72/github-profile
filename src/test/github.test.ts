import { describe, it, expect, beforeEach, vi } from 'vitest'
import type { GitHubRepo, GitHubUser } from '@/types'
import {
  validateUsername,
  fetchUser,
  fetchRepos,
  formatNumber,
  formatDate,
} from '@/utils/github'

const ok = (body: unknown) =>
  ({ ok: true, status: 200, json: async () => body } as unknown as Response)

const bad = (status: number) =>
  ({ ok: false, status, json: async () => ({}) } as unknown as Response)

beforeEach(() => {
  ;(globalThis as any).fetch = vi.fn()
})

describe('validateUsername', () => {
  it('accepts valid GitHub usernames', () => {
    expect(validateUsername('octocat')).toBeNull()
    expect(validateUsername('torvalds')).toBeNull()
    expect(validateUsername('user-name')).toBeNull()
    expect(validateUsername('  octocat  ')).toBeNull()
  })

  it('rejects empty input', () => {
    expect(validateUsername('')).toBe('Enter a GitHub username')
    expect(validateUsername('   ')).toBe('Enter a GitHub username')
  })

  it('rejects invalid formats', () => {
    expect(validateUsername('-octocat')).not.toBeNull()
    expect(validateUsername('octocat-')).not.toBeNull()
    expect(validateUsername('has space')).not.toBeNull()
    expect(validateUsername('user@name')).not.toBeNull()
    expect(validateUsername('a'.repeat(40))).not.toBeNull()
  })
})

describe('fetchUser', () => {
  it('maps a successful response to a GitHubUser', async () => {
    const body: GitHubUser = {
      login: 'octocat',
      name: 'The Octocat',
      avatar_url: 'https://avatars.githubusercontent.com/u/583231?v=4',
      html_url: 'https://github.com/octocat',
      bio: null,
      company: null,
      location: null,
      email: null,
      public_repos: 8,
      followers: 1234,
      following: 9,
      created_at: '2011-01-25T18:44:36Z',
      updated_at: '2026-01-05T10:00:00Z',
    }
    ;(globalThis as any).fetch = vi.fn().mockResolvedValue(ok(body))

    const user = await fetchUser('octocat')
    expect(user.login).toBe('octocat')
    expect(user.name).toBe('The Octocat')
    expect(user.public_repos).toBe(8)

    const fetchMock = (globalThis as any).fetch
    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.github.com/users/octocat',
      expect.objectContaining({
        headers: expect.objectContaining({ Accept: 'application/vnd.github+json' }),
      }),
    )
  })

  it('throws a not-found error for a missing user', async () => {
    ;(globalThis as any).fetch = vi.fn().mockResolvedValue(bad(404))
    await expect(fetchUser('no-such-user-12345')).rejects.toThrow(
      'GitHub user not found',
    )
  })

  it('throws a rate-limit error when the API limits us', async () => {
    ;(globalThis as any).fetch = vi.fn().mockResolvedValue(bad(403))
    await expect(fetchUser('octocat')).rejects.toThrow(
      'GitHub API rate limit exceeded. Try again later.',
    )
  })

  it('throws a network error for other failures', async () => {
    ;(globalThis as any).fetch = vi.fn().mockResolvedValue(bad(500))
    await expect(fetchUser('octocat')).rejects.toThrow(
      'Unable to reach the GitHub API. Check your connection.',
    )
  })
})

describe('fetchRepos', () => {
  it('maps repository items to GitHubRepo[]', async () => {
    const body: GitHubRepo[] = [
      {
        id: 1,
        name: 'hello-world',
        full_name: 'octocat/hello-world',
        html_url: 'https://github.com/octocat/hello-world',
        description: 'My first repo',
        language: 'Ruby',
        stargazers_count: 42,
        forks_count: 9,
        updated_at: '2026-01-05T10:00:00Z',
      },
    ]
    ;(globalThis as any).fetch = vi.fn().mockResolvedValue(ok(body))

    const repos = await fetchRepos('octocat')
    expect(repos).toHaveLength(1)
    expect(repos[0].name).toBe('hello-world')
    expect(repos[0].language).toBe('Ruby')

    const fetchMock = (globalThis as any).fetch
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/repos?sort=updated&per_page=10'),
      expect.anything(),
    )
  })
})

describe('formatNumber', () => {
  it('formats numbers with thousands separators', () => {
    expect(formatNumber(0)).toBe('0')
    expect(formatNumber(1234)).toBe('1,234')
    expect(formatNumber(1000000)).toBe('1,000,000')
  })
})

describe('formatDate', () => {
  it('formats an ISO date string', () => {
    expect(formatDate('2026-01-05T10:00:00.000Z')).toContain('2026')
  })

  it('returns the input unchanged when it cannot be parsed', () => {
    expect(formatDate('not-a-date')).toBe('not-a-date')
  })
})
