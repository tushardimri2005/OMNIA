import { ReactNode } from 'react'
import ParticleField from './ParticleField'
import { cn } from '@/lib/utils'

interface PageLayoutProps {
  children: ReactNode
  className?: string
}

export default function PageLayout({ children, className }: PageLayoutProps) {
  return (
    <div className="relative min-h-screen">
      <ParticleField />
      <div className={cn('relative z-10', className)}>
        {children}
      </div>
    </div>
  )
}

