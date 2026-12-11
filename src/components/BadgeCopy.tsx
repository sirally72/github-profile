import type { GitHubUser } from '@/types'
import { CopyButton } from '@/components/CopyButton'

interface BadgeCopyProps {
  user: GitHubUser
}

export function BadgeCopy({ user }: BadgeCopyProps) {
  const snippet = [
    `[${user.name || user.login}](${user.html_url})`,
    `![${user.login} avatar](${user.avatar_url})`,
    '',
    user.bio ? user.bio : 'No bio',
  ].join('\n')

  return (
    <div className="token-card p-4 sm:p-6">
      <h3 className="text-sm font-semibold text-token-text mb-3">Markdown badge</h3>
      <p className="text-xs text-token-text-secondary mb-3">
        Paste this into your own README.md to embed a link to your profile:
      </p>
      <pre className="mb-3 bg-token-surface border border-token-border rounded p-3 text-xs overflow-x-auto text-token-text">
        {snippet}
      </pre>
      <CopyButton text={snippet} label="Copy badge" />
    </div>
  )
}
