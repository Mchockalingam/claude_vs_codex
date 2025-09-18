import React from 'react'

type AvatarSize = 'sm' | 'md' | 'lg' | 'xl'

export type AvatarProps = {
  name: string
  src?: string
  size?: AvatarSize
  className?: string
}

const sizeClass: Record<AvatarSize, string> = {
  sm: 'h-6 w-6 text-[10px]',
  md: 'h-8 w-8 text-xs',
  lg: 'h-10 w-10 text-sm',
  xl: 'h-12 w-12 text-base',
}

export function Avatar({ name, src, size = 'md', className = '' }: AvatarProps) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  if (src) {
    return (
      <img
        alt={name}
        src={src}
        className={`rounded-full object-cover ${sizeClass[size]} ${className}`}
      />
    )
  }

  return (
    <div className={`rounded-full bg-neutral-200 text-neutral-700 grid place-items-center font-medium ${sizeClass[size]} ${className}`}>
      {initials}
    </div>
  )
}


