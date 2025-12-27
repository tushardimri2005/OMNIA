import { Link, useLocation } from 'react-router-dom'
import { cn } from '@/lib/utils'

interface NavLinkProps {
  to: string
  children: React.ReactNode
  className?: string
}

export default function NavLink({ to, children, className }: NavLinkProps) {
  const location = useLocation()
  const isActive = location.pathname === to

  return (
    <Link
      to={to}
      className={cn(
        'px-4 py-2 rounded-lg transition-all duration-300',
        isActive
          ? 'bg-aurora-blue/20 text-aurora-blue border border-aurora-blue/30'
          : 'text-slate-300 hover:text-aurora-blue hover:bg-glass-bg',
        className
      )}
    >
      {children}
    </Link>
  )
}

