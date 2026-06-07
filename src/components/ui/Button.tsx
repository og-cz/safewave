import type { ButtonHTMLAttributes, ReactNode } from 'react'
import './button.css'

type Variant = 'primary' | 'outline'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  children: ReactNode
  fullWidth?: boolean
}

export function Button({
  variant = 'primary',
  fullWidth = true,
  className = '',
  children,
  ...rest
}: Props) {
  return (
    <button
      type="button"
      className={`sw-btn sw-btn--${variant}${fullWidth ? ' sw-btn--full' : ''} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  )
}
