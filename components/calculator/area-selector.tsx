'use client'

import { Area, CalculatorType, calculatorTypeLabels } from '@/types/calculator'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Plus, ChevronDown, Edit2, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useState } from 'react'
import { Input } from '@/components/ui/input'

interface AreaSelectorProps {
  areas: Area[]
  activeAreaId: string | null
  calculatorType: CalculatorType
  onSelectArea: (areaId: string) => void
  onAddArea: () => void
  onRenameArea: (areaId: string, name: string) => void
}

export function AreaSelector({
  areas,
  activeAreaId,
  calculatorType,
  onSelectArea,
  onAddArea,
  onRenameArea,
}: AreaSelectorProps) {
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingName, setEditingName] = useState('')

  const filteredAreas = areas.filter((a) => a.calculatorType === calculatorType)
  const activeArea = filteredAreas.find((a) => a.id === activeAreaId)

  const startEditing = (area: Area, e: React.MouseEvent) => {
    e.stopPropagation()
    setEditingId(area.id)
    setEditingName(area.name)
  }

  const finishEditing = (areaId: string) => {
    if (editingName.trim()) {
      onRenameArea(areaId, editingName.trim())
    }
    setEditingId(null)
    setEditingName('')
  }

  if (filteredAreas.length === 0) {
    return (
      <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-card/30">
        <span className="text-sm text-muted-foreground">
          No {calculatorTypeLabels[calculatorType].toLowerCase()} areas
        </span>
        <Button size="sm" onClick={onAddArea} className="gap-1">
          <Plus className="h-3.5 w-3.5" />
          Add Area
        </Button>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-card/30">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="gap-2 bg-card border-border">
            <span className="font-medium">{activeArea?.name || 'Select Area'}</span>
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-64">
          {filteredAreas.map((area) => (
            <DropdownMenuItem
              key={area.id}
              className={cn(
                'flex items-center justify-between',
                activeAreaId === area.id && 'bg-primary/10'
              )}
              onClick={() => onSelectArea(area.id)}
            >
              {editingId === area.id ? (
                <div className="flex items-center gap-2 flex-1" onClick={(e) => e.stopPropagation()}>
                  <Input
                    value={editingName}
                    onChange={(e) => setEditingName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') finishEditing(area.id)
                      if (e.key === 'Escape') setEditingId(null)
                    }}
                    className="h-7 text-sm"
                    autoFocus
                  />
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-6 w-6"
                    onClick={() => finishEditing(area.id)}
                  >
                    <Check className="h-3.5 w-3.5" />
                  </Button>
                </div>
              ) : (
                <>
                  <span>{area.name}</span>
                  <div className="flex items-center gap-1">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-6 w-6 opacity-0 group-hover:opacity-100"
                      onClick={(e) => startEditing(area, e)}
                    >
                      <Edit2 className="h-3 w-3" />
                    </Button>
                    {activeAreaId === area.id && (
                      <Check className="h-4 w-4 text-primary" />
                    )}
                  </div>
                </>
              )}
            </DropdownMenuItem>
          ))}
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={onAddArea}>
            <Plus className="mr-2 h-4 w-4" />
            Add New Area
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <span className="text-xs text-muted-foreground">
        {filteredAreas.length} {filteredAreas.length === 1 ? 'area' : 'areas'}
      </span>

      <Button
        variant="ghost"
        size="sm"
        onClick={onAddArea}
        className="ml-auto gap-1 text-muted-foreground hover:text-foreground"
      >
        <Plus className="h-4 w-4" />
        Add Area
      </Button>
    </div>
  )
}
