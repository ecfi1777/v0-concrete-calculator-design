'use client'

import { cn } from '@/lib/utils'
import { Calculator, BarChart3 } from 'lucide-react'

interface MobileNavProps {
  activeView: 'calculator' | 'quantities'
  onViewChange: (view: 'calculator' | 'quantities') => void
}

export function MobileNav({ activeView, onViewChange }: MobileNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card md:hidden">
      <div className="flex h-16">
        <button
          onClick={() => onViewChange('calculator')}
          className={cn(
            'flex flex-1 flex-col items-center justify-center gap-1 transition-colors',
            activeView === 'calculator'
              ? 'text-primary bg-primary/10'
              : 'text-muted-foreground'
          )}
        >
          <Calculator className="h-5 w-5" />
          <span className="text-xs font-medium">Calculator</span>
        </button>
        <button
          onClick={() => onViewChange('quantities')}
          className={cn(
            'flex flex-1 flex-col items-center justify-center gap-1 transition-colors',
            activeView === 'quantities'
              ? 'text-primary bg-primary/10'
              : 'text-muted-foreground'
          )}
        >
          <BarChart3 className="h-5 w-5" />
          <span className="text-xs font-medium">Quantities</span>
        </button>
      </div>
    </nav>
  )
}
