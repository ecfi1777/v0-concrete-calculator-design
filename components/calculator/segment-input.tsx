'use client'

import { Segment } from '@/types/calculator'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Trash2, GripVertical } from 'lucide-react'

interface SegmentInputProps {
  segment: Segment
  index: number
  onChange: (segment: Segment) => void
  onDelete: () => void
}

export function SegmentInput({ segment, index, onChange, onDelete }: SegmentInputProps) {
  return (
    <div className="group flex items-center gap-2 rounded-lg border border-border bg-card p-3 hover:border-primary/30 transition-colors">
      <div className="flex items-center gap-2 text-muted-foreground cursor-grab">
        <GripVertical className="h-4 w-4" />
        <span className="text-xs font-medium w-6">{index + 1}</span>
      </div>
      
      <div className="flex flex-1 items-center gap-2">
        <div className="flex items-center gap-1">
          <Input
            type="number"
            value={segment.feet || ''}
            onChange={(e) => onChange({ ...segment, feet: parseInt(e.target.value) || 0 })}
            className="w-16 h-9 text-center bg-input"
            placeholder="0"
            min={0}
          />
          <span className="text-sm text-muted-foreground">ft</span>
        </div>

        <div className="flex items-center gap-1">
          <Input
            type="number"
            value={segment.inches || ''}
            onChange={(e) => onChange({ ...segment, inches: parseInt(e.target.value) || 0 })}
            className="w-14 h-9 text-center bg-input"
            placeholder="0"
            min={0}
            max={11}
          />
          <span className="text-sm text-muted-foreground">in</span>
        </div>

        <Select
          value={segment.fraction}
          onValueChange={(value) => onChange({ ...segment, fraction: value as Segment['fraction'] })}
        >
          <SelectTrigger className="w-20 h-9 bg-input">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="0">0</SelectItem>
            <SelectItem value="1/4">1/4</SelectItem>
            <SelectItem value="1/2">1/2</SelectItem>
            <SelectItem value="3/4">3/4</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive transition-opacity"
        onClick={onDelete}
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  )
}
