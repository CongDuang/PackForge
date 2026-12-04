import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type IconName =
  | 'trash'
  | 'copy'
  | 'clear'
  | 'collapse'
  | 'expand'
  | 'refresh'
  | 'selectAll'
  | 'invert'
  | 'folderIn'
  | 'close'

type IconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  label: string
  icon: IconName
  tone?: 'default' | 'danger' | 'plain' | 'accent' | 'warn' | 'primary'
}

const icons: Record<IconName, ReactNode> = {
  trash: (
    <>
      <path d="M3 6h18" />
      <path d="M8 6V4h8v2" />
      <path d="M19 6l-1 14H6L5 6" />
    </>
  ),
  copy: (
    <>
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </>
  ),
  clear: (
    <>
      <path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21" />
      <path d="M22 21H7" />
      <path d="m5 11 9 9" />
    </>
  ),
  collapse: <path d="m18 15-6-6-6 6" />,
  expand: <path d="m6 9 6 6 6-6" />,
  refresh: (
    <>
      <path d="M21 12a9 9 0 1 1-2.64-6.36L21 8" />
      <path d="M21 3v5h-5" />
    </>
  ),
  selectAll: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="m8 12 2.5 2.5L16 9" />
    </>
  ),
  invert: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M12 3v18" />
      <path d="M12 8h6M12 12h6M12 16h6" />
    </>
  ),
  close: (
    <>
      <path d="M6 6 18 18" />
      <path d="M18 6 6 18" />
    </>
  ),
  folderIn: (
    <>
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path d="M12 10v6" />
      <path d="m9 13 3 3 3-3" />
    </>
  ),
}

export default function IconButton({
  label,
  icon,
  tone = 'default',
  className = '',
  type = 'button',
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      title={label}
      aria-label={label}
      className={[
        'inline-flex shrink-0 cursor-pointer items-center justify-center outline-none',
        'focus-visible:ring-2',
        'disabled:cursor-not-allowed disabled:opacity-50',
        tone === 'plain'
          ? 'h-6 w-6 text-[var(--text-muted)] hover:text-[var(--text-primary)] focus-visible:ring-[var(--accent)]'
          : tone === 'danger'
            ? 'h-8 w-8 rounded-md border border-[var(--danger)]/50 text-[var(--danger)] hover:bg-[var(--danger)]/10 focus-visible:ring-[var(--danger)]'
            : tone === 'accent'
              ? 'h-8 w-8 rounded-md border border-[var(--accent)]/60 bg-[var(--accent)]/15 text-[var(--accent)] hover:bg-[var(--accent)]/25 focus-visible:ring-[var(--accent)]'
              : tone === 'warn'
                ? 'h-8 w-8 rounded-md border border-[var(--warn)]/60 bg-[var(--warn)]/15 text-[var(--warn)] hover:bg-[var(--warn)]/25 focus-visible:ring-[var(--warn)]'
                : tone === 'primary'
                  ? 'h-8 w-8 rounded-md bg-[var(--accent)] text-[var(--bg-base)] hover:bg-[var(--accent-dim)] focus-visible:ring-[var(--accent)]'
                  : 'h-8 w-8 rounded-md border border-[var(--border)] bg-[var(--bg-panel)] text-[var(--text-primary)] hover:bg-[var(--bg-base)] focus-visible:ring-[var(--accent)]',
        className,
      ].join(' ')}
      {...props}
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {icons[icon]}
      </svg>
    </button>
  )
}
