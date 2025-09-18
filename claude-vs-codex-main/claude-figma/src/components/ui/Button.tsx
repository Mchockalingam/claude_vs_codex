import React from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
}

const base = 'inline-flex items-center justify-center font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[--color-dark] disabled:opacity-50 disabled:pointer-events-none'

const variantClass: Record<ButtonVariant, string> = {
  primary: 'bg-[--color-dark] text-[--color-white] hover:bg-[--color-black] rounded-[--radius-full]',
  secondary: 'bg-[--color-accent] text-[--color-dark] hover:bg-[--color-accent-alt] rounded-[--radius-full]',
  ghost: 'bg-transparent text-[--color-foreground] hover:text-[--color-dark] hover:bg-[--color-white]',
}

const sizeClass: Record<ButtonSize, string> = {
  sm: 'h-[48px] px-[24px] text-body-sm',
  md: 'h-[60px] px-[40px] text-body-md',
  lg: 'h-[60px] px-[40px] text-body-lg',
}

export function Button({ variant = 'primary', size = 'md', className = '', ...props }: ButtonProps) {
  const cls = `${base} ${variantClass[variant]} ${sizeClass[size]} ${className}`
  return <button className={cls} {...props} />
}



