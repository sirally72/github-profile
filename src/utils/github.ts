import {
  GITHUB_API,
  MAX_REPOS,
  USERNAME_PATTERN,
  type GitHubRepo,
  type GitHubUser,
} from '@/types'

export function validateUsername(login: string): string | null {
  const trimmed = login.trim()
  if (!trimmed) {
    return 'Enter a GitHub username'
  }
  if (!USERNAME_PATTERN.test(trimmed)) {
    return 'Invalid GitHub username format'
  }
  return null
}

async function json<T>(res: Response): Promise<T> {
  if (res.status === 404) {
    throw new Error('GitHub user not found')
  }
  if (res.status === 403) {
    throw new Error('GitHub API rate limit exceeded. Try again later.')
  }
  if (!res.ok) {
    throw new Error('Unable to reach the GitHub API. Check your connection.')
  }
  return (await res.json()) as T
}

export function errorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message
  }
  return 'An unexpected error occurred'
}

export async function fetchUser(login: string): Promise<GitHubUser> {
  const res = await fetch(`${GITHUB_API}/users/${encodeURIComponent(login)}`, {
    headers: { Accept: 'application/vnd.github+json' },
  })
  return json<GitHubUser>(res)
}

export async function fetchRepos(login: string): Promise<GitHubRepo[]> {
  const res = await fetch(
    `${GITHUB_API}/users/${encodeURIComponent(login)}/repos?sort=updated&per_page=${MAX_REPOS}`,
    { headers: { Accept: 'application/vnd.github+json' } },
  )
  return json<GitHubRepo[]>(res)
}

export function formatNumber(value: number): string {
  return value.toLocaleString('en-US')
}

export function formatDate(iso: string): string {
  const d = new Date(iso)
  if (isNaN(d.getTime())) return iso
  return d.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}
