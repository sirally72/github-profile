import type { GitHubRepo } from '@/types'
import { formatDate, formatNumber } from '@/utils/github'

interface RepoListProps {
  repos: GitHubRepo[]
}

export function RepoList({ repos }: RepoListProps) {
  if (repos.length === 0) {
    return (
      <div className="token-card p-6 text-center">
        <p className="text-token-text-secondary">No public repositories found.</p>
      </div>
    )
  }

  return (
    <div className="token-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-token-text uppercase tracking-wider">
          Recent repositories
        </h3>
        <p className="text-xs text-token-text-secondary">{repos.length} repository(ies)</p>
      </div>
      <table className="w-full text-left border-collapse divide-y divide-token-border">
        <thead>
          <tr>
            <th className="pb-3 text-left text-xs font-semibold text-token-text-secondary uppercase">Repository</th>
            <th className="pb-3 text-left text-xs font-semibold text-token-text-secondary uppercase">Description</th>
            <th className="pb-3 text-right text-xs font-semibold text-token-text-secondary uppercase">Stars</th>
            <th className="pb-3 text-right text-xs font-semibold text-token-text-secondary uppercase">Forks</th>
            <th className="pb-3 text-right text-xs font-semibold text-token-text-secondary uppercase">Updated</th>
          </tr>
        </thead>
        <tbody>
          {repos.map((repo) => (
            <tr key={repo.id} className="hover:bg-token-surface-hover transition-colors">
              <td className="py-3">
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-token-accent hover:text-token-accent-hover"
                >
                  {repo.name}
                </a>
              </td>
              <td className="py-3 text-sm text-token-text-secondary">
                {repo.description || '—'}
              </td>
              <td className="py-3 text-sm text-right text-token-text">{formatNumber(repo.stargazers_count)}</td>
              <td className="py-3 text-sm text-right text-token-text">{formatNumber(repo.forks_count)}</td>
              <td className="py-3 text-sm text-right text-token-text-secondary">
                {formatDate(repo.updated_at)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
