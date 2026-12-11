import { useCallback, useEffect, useState } from 'react'
import { useLocation } from 'wouter'
import { Button } from '@/components/Button'
import { Input } from '@/components/Input'
import { HISTORY_KEY, MAX_HISTORY } from '@/types'
import { validateUsername } from '@/utils/github'

export default function HomePage() {
  const [, navigate] = useLocation()
  const [query, setQuery] = useState('')
  const [error, setError] = useState('')
  const [history, setHistory] = useState<string[]>([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem(HISTORY_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) {
          setHistory(parsed.filter((item) => typeof item === 'string').slice(0, MAX_HISTORY))
        }
      }
    } catch {
      // localStorage unavailable — start with empty history
    }
  }, [])

  const addToHistory = useCallback((login: string) => {
    setHistory((prev) => {
      const next = [login, ...prev.filter((item) => item !== login)].slice(0, MAX_HISTORY)
      try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(next))
      } catch {
        // localStorage unavailable — history is session-only
      }
      return next
    })
  }, [])

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      setError('')
      const validationError = validateUsername(query)
      if (validationError) {
        setError(validationError)
        return
      }
      addToHistory(query.trim())
      navigate(`/u/${encodeURIComponent(query.trim())}`)
    },
    [query, navigate, addToHistory],
  )

  const handleHistoryClick = useCallback(
    (login: string) => {
      navigate(`/u/${encodeURIComponent(login)}`)
    },
    [navigate],
  )

  return (
    <div className="max-w-2xl mx-auto">
      <div className="token-card">
        <h2 className="text-xl font-bold text-token-text mb-1">Look up a GitHub profile</h2>
        <p className="text-token-text-secondary text-sm mb-4">
          Enter a GitHub username to view their public profile and recent repositories.
        </p>
        <form onSubmit={handleSubmit} className="space-y-3">
          <Input
            label="GitHub username"
            id="username"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            error={error}
            placeholder="e.g. torvalds"
          />
          <Button type="submit" variant="primary" disabled={query.trim().length === 0}>
            Search
          </Button>
        </form>
      </div>

      {history.length > 0 && (
        <div className="token-card">
          <h3 className="text-sm font-semibold text-token-text mb-3">Recent searches</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            {history.map((login) => (
              <Button
                key={login}
                onClick={() => handleHistoryClick(login)}
                variant="secondary"
                className="w-full text-left font-medium hover:bg-token-surface-hover"
              >
                @{login}
              </Button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
