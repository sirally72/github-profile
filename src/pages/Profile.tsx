import { useCallback, useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'wouter'
import type { GitHubRepo, GitHubUser } from '@/types'
import { Button } from '@/components/Button'
import { ErrorBanner } from '@/components/ErrorBanner'
import { BadgeCopy } from '@/components/BadgeCopy'
import { ProfileCard } from '@/components/ProfileCard'
import { RepoList } from '@/components/RepoList'
import { fetchRepos, fetchUser } from '@/utils/github'

export default function ProfilePage() {
  const params = useParams<{ login: string }>()
  const login = params.login
  const [, navigate] = useLocation()
  const [user, setUser] = useState<GitHubUser | null>(null)
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(() => {
    setLoading(true)
    setError('')
    Promise.all([fetchUser(login), fetchRepos(login)])
      .then(([u, r]) => {
        setUser(u)
        setRepos(r)
        setLoading(false)
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'An unexpected error occurred')
        setLoading(false)
      })
  }, [login])

  useEffect(() => {
    load()
  }, [load])

  if (error) {
    return (
      <div className="max-w-2xl mx-auto">
        <ErrorBanner message={error} onRetry={() => navigate('/')} />
        <p className="mt-4 text-sm text-token-text-secondary">
          Try another username, or check back later if the GitHub API is rate limiting.
        </p>
      </div>
    )
  }

  if (loading || !user) {
    return (
      <div className="max-w-2xl mx-auto flex items-center justify-center min-h-[300px]">
        <p className="text-token-text-secondary">Loading profile…</p>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="text-sm text-token-text-secondary hover:text-token-text hover:underline"
        >
          ← Back to search
        </Link>
        <Button
          onClick={() => navigate(`/u/${encodeURIComponent(login)}`)}
          variant="secondary"
          size="sm"
        >
          Refresh
        </Button>
      </div>
      <ProfileCard user={user} />
      <RepoList repos={repos} />
      <BadgeCopy user={user} />
    </div>
  )
}
