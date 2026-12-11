export interface GitHubUser {
  login: string
  name: string | null
  avatar_url: string
  html_url: string
  bio: string | null
  company: string | null
  location: string | null
  email: string | null
  public_repos: number
  followers: number
  following: number
  created_at: string
  updated_at: string
}

export interface GitHubRepo {
  id: number
  name: string
  full_name: string
  html_url: string
  description: string | null
  language: string | null
  stargazers_count: number
  forks_count: number
  updated_at: string
}

export interface ProfileError {
  type: 'invalid' | 'not_found' | 'rate_limited' | 'network'
  message: string
}

export const GITHUB_API = 'https://api.github.com'
export const MAX_REPOS = 10
export const HISTORY_KEY = 'github-profile-history'
export const MAX_HISTORY = 8

// GitHub usernames: alphanumeric and hyphens, must not start or end with a hyphen, max 39 chars
export const USERNAME_PATTERN = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/

export const EMPTY_ERROR: ProfileError = { type: 'invalid', message: '' }
