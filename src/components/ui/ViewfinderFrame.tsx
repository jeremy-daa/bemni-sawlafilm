import type { ReactNode } from 'react'

/**
 * Camera-viewfinder corner marks around an image: the same motif as the homepage hero.
 * Purely decorative; hidden from screen readers.
 */
export function ViewfinderFrame({
  children,
  label,
  tone = 'gold',
  className = '',
}: {
  children: ReactNode
  label?: string
  tone?: 'gold' | 'light'
  className?: string
}) {
  const c = tone === 'gold' ? 'border-ember' : 'border-white/70'
  const corner = `absolute w-5 h-5 ${c} pointer-events-none`
  return (
    <div className={`relative p-2.5 ${className}`}>
      {children}
      <span className={`${corner} top-0 left-0 border-t-2 border-l-2`} aria-hidden="true" />
      <span className={`${corner} top-0 right-0 border-t-2 border-r-2`} aria-hidden="true" />
      <span className={`${corner} bottom-0 left-0 border-b-2 border-l-2`} aria-hidden="true" />
      <span className={`${corner} bottom-0 right-0 border-b-2 border-r-2`} aria-hidden="true" />
      {label && (
        <span
          className="absolute top-5 left-5 inline-flex items-center gap-1.5 bg-ink/70 text-white text-[10px] font-medium tracking-[0.14em] uppercase px-2 py-1 rounded-[2px] pointer-events-none"
          aria-hidden="true"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#E5484D]" />
          {label}
        </span>
      )}
    </div>
  )
}
