'use client'

import { Segment } from '@/types/calculator'
import { Button } from '@/components/ui/button'
import { Trash2, Minus, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SegmentInputProps {
  segment: Segment
  index: number
  onChange: (segment: Segment) => void
  onDelete: () => void
}

const fractionValues: Segment['fraction'][] = ['0', '1/4', '1/2', '3/4']

function StepperControl({
  label,
  value,
  displayValue,
  onIncrement,
  onDecrement,
  min = 0,
  max,
}: {
  label: string
  value: number
  displayValue?: string
  onIncrement: () => void
  onDecrement: () => void
  min?: number
  max?: number
}) {
  const canDecrement = value > min
  const canIncrement = max === undefined || value < max

  return (
    <div className="flex flex-col items-center gap-1">
      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
        {label}
      </span>
      <div className="flex items-center gap-0">
        <Button
          type="button"
          variant="outline"
          size="icon"
          className={cn(
            "h-12 w-12 rounded-r-none border-r-0 text-lg font-bold touch-manipulation",
            "active:scale-95 transition-transform",
            !canDecrement && "opacity-40"
          )}
          onClick={onDecrement}
          disabled={!canDecrement}
        >
          <Minus className="h-5 w-5" />
        </Button>
        <div className="flex h-12 w-14 items-center justify-center border border-border bg-input text-lg font-semibold tabular-nums">
          {displayValue ?? value}
        </div>
        <Button
          type="button"
          variant="outline"
          size="icon"
          className={cn(
            "h-12 w-12 rounded-l-none border-l-0 text-lg font-bold touch-manipulation",
            "active:scale-95 transition-transform",
            !canIncrement && "opacity-40"
          )}
          onClick={onIncrement}
          disabled={!canIncrement}
        >
          <Plus className="h-5 w-5" />
        </Button>
      </div>
    </div>
  )
}

function FractionSelector({
  value,
  onChange,
}: {
  value: Segment['fraction']
  onChange: (value: Segment['fraction']) => void
}) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
        Fraction
      </span>
      <div className="flex rounded-lg border border-border overflow-hidden">
        {fractionValues.map((fraction) => (
          <button
            key={fraction}
            type="button"
            onClick={() => onChange(fraction)}
            className={cn(
              "h-12 w-12 text-sm font-medium transition-colors touch-manipulation",
              "active:scale-95",
              value === fraction
                ? "bg-primary text-primary-foreground"
                : "bg-input hover:bg-secondary"
            )}
          >
            {fraction === '0' ? '0' : fraction}
          </button>
        ))}
      </div>
    </div>
  )
}

export function SegmentInput({ segment, index, onChange, onDelete }: SegmentInputProps) {
  const handleFeetChange = (delta: number) => {
    const newFeet = Math.max(0, (segment.feet || 0) + delta)
    onChange({ ...segment, feet: newFeet })
  }

  const handleInchesChange = (delta: number) => {
    let newInches = (segment.inches || 0) + delta
    let newFeet = segment.feet || 0

    // Roll over inches to feet
    if (newInches >= 12) {
      newFeet += 1
      newInches = 0
    } else if (newInches < 0 && newFeet > 0) {
      newFeet -= 1
      newInches = 11
    } else if (newInches < 0) {
      newInches = 0
    }

    onChange({ ...segment, feet: newFeet, inches: newInches })
  }

  const handleFractionChange = (fraction: Segment['fraction']) => {
    onChange({ ...segment, fraction })
  }

  // Calculate total for display
  const totalInches =
    (segment.feet || 0) * 12 +
    (segment.inches || 0) +
    (segment.fraction === '1/4' ? 0.25 : segment.fraction === '1/2' ? 0.5 : segment.fraction === '3/4' ? 0.75 : 0)

  const displayLength = () => {
    const ft = segment.feet || 0
    const inches = segment.inches || 0
    const frac = segment.fraction !== '0' ? ` ${segment.fraction}` : ''
    
    if (ft === 0 && inches === 0 && segment.fraction === '0') {
      return '0"'
    }
    
    let result = ''
    if (ft > 0) result += `${ft}'`
    if (inches > 0 || segment.fraction !== '0') {
      result += ` ${inches}${frac}"`
    }
    return result.trim()
  }

  return (
    <div className="rounded-xl border border-border bg-card p-4 space-y-4">
      {/* Header with segment number and delete */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
            {index + 1}
          </span>
          <span className="text-sm font-medium text-foreground">Segment Length</span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
          onClick={onDelete}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>

      {/* Stepper Controls */}
      <div className="flex flex-wrap items-end justify-center gap-4">
        <StepperControl
          label="Feet"
          value={segment.feet || 0}
          onIncrement={() => handleFeetChange(1)}
          onDecrement={() => handleFeetChange(-1)}
        />
        <StepperControl
          label="Inches"
          value={segment.inches || 0}
          onIncrement={() => handleInchesChange(1)}
          onDecrement={() => handleInchesChange(-1)}
          max={11}
        />
        <FractionSelector
          value={segment.fraction}
          onChange={handleFractionChange}
        />
      </div>

      {/* Total Display */}
      <div className="flex items-center justify-center rounded-lg bg-secondary/50 py-3">
        <span className="text-xl font-bold text-foreground">{displayLength()}</span>
      </div>
    </div>
  )
}
