import { content } from '#/content'

// The varksh_ wordmark: the handle in mono, then a blinking vermilion cursor.
export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`wordmark ${className}`}>
      {content.profile.handle}
      <span className="wordmark-cursor" aria-hidden="true">_</span>
    </span>
  )
}
