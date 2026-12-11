import type { GitHubUser } from '@/types'
import { CopyButton } from '@/components/CopyButton'
import { formatDate, formatNumber } from '@/utils/github'

interface ProfileCardProps {
  user: GitHubUser
}

export function ProfileCard({ user }: ProfileCardProps) {
  const snippet = [
    `[${user.name || user.login}](${user.html_url})`,
    `![${user.login} avatar](${user.avatar_url})`,
    '',
    `${user.bio || 'No bio'}`,
  ].join('\n')

  return (
    <article className="token-card max-w-3xl">
      <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
        <div className="flex-shrink-0">
          <img
            src={user.avatar_url}
            alt={`Avatar of ${user.login}`}
            width="120"
            height="120"
            className="rounded-full border border-token-border"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="flex-1">
          <div className="flex items-baseline gap-2 mb-1">
            <h1 className="text-2xl font-bold text-token-text">{user.name || user.login}</h1>
            <span className="text-sm text-token-text-secondary">@{user.login}</span>
          </div>
          {user.bio && (
            <p className="text-token-text-secondary mb-3 whitespace-pre-line">{user.bio}</p>
          )}
          <div className="flex flex-wrap gap-2 mb-4">
            {user.company && (
              <span className="px-2.5 py-1 rounded bg-token-surface-hover text-xs text-token-text-secondary border border-token-border">
                {user.company}
              </span>
            )}
            {user.location && (
              <span className="px-2.5 py-1 rounded bg-token-surface-hover text-xs text-token-text-secondary border border-token-border">
                {user.location}
              </span>
            )}
            {user.email && (
              <span className="px-2.5 py-1 rounded bg-token-surface-hover text-xs text-token-text-secondary border border-token-border">
                {user.email}
              </span>
            )}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <p className="text-token-text-secondary">Public repos</p>
              <p className="font-semibold text-token-text">{formatNumber(user.public_repos)}</p>
            </div>
            <div>
              <p className="text-token-text-secondary">Followers</p>
              <p className="font-semibold text-token-text">{formatNumber(user.followers)}</p>
            </div>
            <div>
              <p className="text-token-text-secondary">Following</p>
              <p className="font-semibold text-token-text">{formatNumber(user.following)}</p>
            </div>
            <div>
              <p className="text-token-text-secondary">Joined</p>
              <p className="font-semibold text-token-text">{formatDate(user.created_at)}</p>
            </div>
          </div>
          <div className="mt-4 flex gap-3">
            <a
              href={user.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              View on GitHub
            </a>
            <CopyButton text={snippet} label="Copy markdown badge" />
          </div>
        </div>
      </div>
    </article>
  )
}
