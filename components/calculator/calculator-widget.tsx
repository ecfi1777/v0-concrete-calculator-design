'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp, Maximize2, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { cn } from '@/lib/utils'
import Link from 'next/link'

interface CalculatorWidgetProps {
  children: React.ReactNode
  title?: string
  defaultOpen?: boolean
  className?: string
}

export function CalculatorWidget({
  children,
  title = 'Calculator',
  defaultOpen = false,
  className,
}: CalculatorWidgetProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className={cn('w-full', className)}>
      <div className="rounded-lg border border-border bg-card shadow-sm overflow-hidden">
        {/* Widget Header */}
        <div className="flex items-center justify-between border-b border-border bg-card/80 px-4 py-3">
          <CollapsibleTrigger asChild>
            <button className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors">
              {isOpen ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
              {title}
            </button>
          </CollapsibleTrigger>
          
          <div className="flex items-center gap-2">
            <Link href="/calculator">
              <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground hover:text-foreground">
                <Maximize2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Full Page</span>
              </Button>
            </Link>
          </div>
        </div>

        {/* Collapsed Preview */}
        {!isOpen && (
          <CollapsibleTrigger asChild>
            <button className="w-full px-4 py-3 text-left hover:bg-secondary/30 transition-colors">
              <p className="text-sm text-muted-foreground">
                Click to expand calculator and quantities...
              </p>
            </button>
          </CollapsibleTrigger>
        )}

        {/* Expanded Content */}
        <CollapsibleContent>
          <div className="max-h-[500px] overflow-auto">
            {children}
          </div>
        </CollapsibleContent>
      </div>
    </Collapsible>
  )
}
