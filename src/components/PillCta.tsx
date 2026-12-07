import { memo, type ButtonHTMLAttributes, type ReactElement, type ReactNode } from 'react'
import { getSafeExternalUrl } from '../utils/parsers'

export type PillCtaVariant = 'primary' | 'secondary'
export type PillCtaSize = 'sm' | 'md'

export interface PillExternalLinkProps {
  href: string
  label: string
  icon: ReactNode
  variant?: PillCtaVariant
  size?: PillCtaSize
  className?: string
  ariaLabel?: string
}

export interface PillButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  label: string
  icon: ReactNode
  variant?: PillCtaVariant
  size?: PillCtaSize
}

const SIZE_CLASSES: Record<PillCtaSize, string> = {
  sm: 'h-9 pl-4 pr-1.5 text-xs sm:text-[13px]',
  md: 'h-12 pl-6 pr-2 text-sm'
}

const ICON_WELL_SIZES: Record<PillCtaSize, string> = {
  sm: '!h-6 !w-6',
  md: '!h-8 !w-8'
}

/** Button-in-Button external pill CTA with diagonal kinetic icon well and safe URL guard. */
export const PillExternalLink = memo(function PillExternalLink({
  href,
  label,
  icon,
  variant = 'primary',
  size = 'md',
  className = '',
  ariaLabel
}: PillExternalLinkProps): ReactElement {
  const safeHref = getSafeExternalUrl(href) ?? '#'
  const variantClass = variant === 'primary' ? 'btn-pill-primary' : 'btn-pill-secondary'

  return (
    <a
      href={safeHref}
      target={safeHref === '#' ? undefined : '_blank'}
      rel={safeHref === '#' ? undefined : 'noopener noreferrer'}
      aria-label={ariaLabel}
      className={`group ${variantClass} ${SIZE_CLASSES[size]} ${className}`.trim()}
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className={`btn-pill-icon-well ${ICON_WELL_SIZES[size]}`}
      >
        {icon}
      </span>
    </a>
  )
})

/** Button-in-Button interactive pill button with nested circular icon enclosure. */
export const PillButton = memo(function PillButton({
  label,
  icon,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...rest
}: PillButtonProps): ReactElement {
  const variantClass = variant === 'primary' ? 'btn-pill-primary' : 'btn-pill-secondary'

  return (
    <button
      type={type}
      className={`group ${variantClass} ${SIZE_CLASSES[size]} ${className}`.trim()}
      {...rest}
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className={`btn-pill-icon-well ${ICON_WELL_SIZES[size]}`}
      >
        {icon}
      </span>
    </button>
  )
})
