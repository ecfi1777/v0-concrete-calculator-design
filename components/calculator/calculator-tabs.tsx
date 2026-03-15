'use client'

import { cn } from '@/lib/utils'
import {
  CalculatorType,
  calculatorTypeLabels,
} from '@/types/calculator'
import { Info } from 'lucide-react'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'

interface CalculatorTabsProps {
  activeTab: CalculatorType
  onTabChange: (tab: CalculatorType) => void
}

const tabs: CalculatorType[] = [
  'footings',
  'walls',
  'grade_beam',
  'curb',
  'slab',
  'pier_pad',
  'cylinder',
  'steps',
]

const tabDescriptions: Record<CalculatorType, string> = {
  footings: 'Calculate linear footings with optional wall add-on',
  walls: 'Standalone wall calculations by linear footage',
  grade_beam: 'Horizontal beam calculations by linear footage',
  curb: 'Curb and gutter combined calculations',
  slab: 'Flat slab calculations by area with sections',
  pier_pad: 'Individual pier pad volume calculations',
  cylinder: 'Cylindrical column/pier calculations',
  steps: 'Step and stair calculations with platform',
}

export function CalculatorTabs({ activeTab, onTabChange }: CalculatorTabsProps) {
  return (
    <TooltipProvider>
      <div className="flex border-b border-border bg-card/50 overflow-x-auto">
        {tabs.map((tab) => (
          <div key={tab} className="relative flex items-center">
            <button
              onClick={() => onTabChange(tab)}
              className={cn(
                'flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors whitespace-nowrap',
                'hover:bg-secondary/50',
                activeTab === tab
                  ? 'text-primary border-b-2 border-primary bg-secondary/30'
                  : 'text-muted-foreground'
              )}
            >
              {calculatorTypeLabels[tab]}
            </button>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  className={cn(
                    'absolute right-1 top-1/2 -translate-y-1/2 p-1 rounded hover:bg-secondary/50',
                    'text-muted-foreground/50 hover:text-muted-foreground',
                    'opacity-0 group-hover:opacity-100 transition-opacity'
                  )}
                  onClick={(e) => {
                    e.stopPropagation()
                    // TODO: Open info modal
                  }}
                >
                  <Info className="h-3 w-3" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="bottom" className="max-w-xs">
                <p>{tabDescriptions[tab]}</p>
              </TooltipContent>
            </Tooltip>
          </div>
        ))}
      </div>
    </TooltipProvider>
  )
}
