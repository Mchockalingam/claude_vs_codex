import React from 'react'

export type CardProps = {
  className?: string
  children: React.ReactNode
}

export function Card({ className = '', children }: CardProps) {
  return <div className={`bg-white rounded-lg border border-neutral-200 shadow-sm ${className}`}>{children}</div>
}

export function CardHeader({ className = '', children }: CardProps) {
  return <div className={`px-4 py-3 border-b border-neutral-200 ${className}`}>{children}</div>
}

export function CardContent({ className = '', children }: CardProps) {
  return <div className={`px-4 py-4 ${className}`}>{children}</div>
}

export function CardFooter({ className = '', children }: CardProps) {
  return <div className={`px-4 py-3 border-t border-neutral-200 ${className}`}>{children}</div>
}



