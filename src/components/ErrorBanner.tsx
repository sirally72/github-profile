import { Button } from '@/components/Button'

interface ErrorBannerProps {
  message: string
  onRetry?: () => void
}

export function ErrorBanner({ message, onRetry }: ErrorBannerProps) {
  return (
    <div
      role="alert"
      className="token-card p-4 rounded-lg border border-token-danger/30 bg-token-danger/10"
    >
      <h3 className="text-sm font-semibold text-token-danger mb-1">Could not load profile</h3>
      <p className="text-token-text-secondary text-sm mb-3">{message}</p>
      {onRetry && (
        <Button onClick={onRetry} variant="secondary" size="sm">
          Try again
        </Button>
      )}
    </div>
  )
}
