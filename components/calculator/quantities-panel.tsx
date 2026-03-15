'use client'

import { Area, Project, calculatorTypeLabels } from '@/types/calculator'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Pencil, Trash2, ChevronDown, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useState } from 'react'

interface QuantitiesPanelProps {
  project: Project
  areas: Area[]
  onEditArea: (areaId: string) => void
  onDeleteArea: (areaId: string) => void
}

// Helper function to calculate totals
function calculateAreaTotals(area: Area) {
  // Calculate total linear feet from segments
  const totalLinearFt = area.segments.reduce((sum, seg) => {
    const fractionValue = seg.fraction === '0' ? 0 : 
      seg.fraction === '1/4' ? 0.25 : 
      seg.fraction === '1/2' ? 0.5 : 0.75
    return sum + seg.feet + (seg.inches + fractionValue * 12) / 12
  }, 0)

  // Calculate footing volume
  const footingWidthFt = ((area.inputs.footing_width_in as number) || 0) / 12
  const footingDepthFt = ((area.inputs.footing_depth_in as number) || 0) / 12
  const footingVolumeCy = (totalLinearFt * footingWidthFt * footingDepthFt) / 27

  // Calculate wall volume if enabled
  let wallVolumeCy = 0
  if (area.inputs.wall_enabled) {
    const wallHeightFt = ((area.inputs.wall_height_in as number) || 0) / 12
    const wallThicknessFt = ((area.inputs.wall_thickness_in as number) || 0) / 12
    wallVolumeCy = (totalLinearFt * wallHeightFt * wallThicknessFt) / 27
  }

  // Apply waste
  const wasteMultiplier = 1 + (area.wastePct || 0) / 100
  const totalVolumeCy = (footingVolumeCy + wallVolumeCy) * wasteMultiplier

  // Calculate rebar
  let rebarHLf = 0
  let rebarVLf = 0
  if (area.rebarEnabled && area.rebarConfig) {
    if (area.rebarConfig.hEnabled) {
      const numSplices = Math.floor(totalLinearFt / 20)
      const overlapLf = numSplices * ((area.rebarConfig.hOverlapIn || 12) / 12) * (area.rebarConfig.hNumRows || 0)
      const baseLf = totalLinearFt * (area.rebarConfig.hNumRows || 0)
      rebarHLf = (baseLf + overlapLf) * (1 + (area.rebarConfig.hWastePct || 0) / 100)
    }
    if (area.rebarConfig.vEnabled) {
      const numBars = Math.floor(totalLinearFt * 12 / (area.rebarConfig.vSpacingIn || 24)) + 1
      const barHeightFt = (area.rebarConfig.vBarHeightFt || 0) + (area.rebarConfig.vBarHeightIn || 0) / 12
      rebarVLf = numBars * barHeightFt * (1 + (area.rebarConfig.vWastePct || 0) / 100)
    }
  }

  return {
    totalLinearFt,
    footingVolumeCy,
    wallVolumeCy,
    totalVolumeCy,
    rebarHLf,
    rebarVLf,
    totalRebarLf: rebarHLf + rebarVLf,
  }
}

function AreaCard({ 
  area, 
  onEdit, 
  onDelete 
}: { 
  area: Area
  onEdit: () => void
  onDelete: () => void
}) {
  const [isExpanded, setIsExpanded] = useState(true)
  const totals = calculateAreaTotals(area)

  return (
    <Card className="border-border bg-card/50">
      <CardHeader className="py-3 px-4">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 text-left"
          >
            {isExpanded ? (
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            ) : (
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            )}
            <CardTitle className="text-sm font-medium text-foreground">
              {area.name}
            </CardTitle>
            <span className="text-xs text-muted-foreground">
              ({calculatorTypeLabels[area.calculatorType]})
            </span>
          </button>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-muted-foreground hover:text-foreground"
              onClick={onEdit}
            >
              <Pencil className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-muted-foreground hover:text-destructive"
              onClick={onDelete}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </CardHeader>
      {isExpanded && (
        <CardContent className="px-4 pb-4 pt-0">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total Linear Feet</span>
              <span className="font-medium text-foreground">
                {totals.totalLinearFt.toFixed(2)} ft
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Footing Volume</span>
              <span className="font-medium text-foreground">
                {totals.footingVolumeCy.toFixed(2)} yd³
              </span>
            </div>
            {area.inputs.wall_enabled && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Wall Volume</span>
                <span className="font-medium text-foreground">
                  {totals.wallVolumeCy.toFixed(2)} yd³
                </span>
              </div>
            )}
            <div className="my-2 h-px bg-border" />
            <div className="flex justify-between">
              <span className="font-medium text-foreground">Area Total</span>
              <span className="font-semibold text-primary">
                {totals.totalVolumeCy.toFixed(2)} yd³
              </span>
            </div>
            {area.rebarEnabled && totals.totalRebarLf > 0 && (
              <>
                <div className="my-2 h-px bg-border" />
                {totals.rebarHLf > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Rebar (Horiz {area.rebarConfig?.hBarSize})
                    </span>
                    <span className="font-medium text-foreground">
                      {Math.round(totals.rebarHLf)} LF
                    </span>
                  </div>
                )}
                {totals.rebarVLf > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Rebar (Vert {area.rebarConfig?.vBarSize})
                    </span>
                    <span className="font-medium text-foreground">
                      {Math.round(totals.rebarVLf)} LF
                    </span>
                  </div>
                )}
              </>
            )}
          </div>
        </CardContent>
      )}
    </Card>
  )
}

export function QuantitiesPanel({ 
  project, 
  areas, 
  onEditArea, 
  onDeleteArea 
}: QuantitiesPanelProps) {
  // Calculate project totals
  const projectTotals = areas.reduce(
    (acc, area) => {
      const totals = calculateAreaTotals(area)
      return {
        totalConcreteCy: acc.totalConcreteCy + totals.totalVolumeCy,
        totalRebarLf: acc.totalRebarLf + totals.totalRebarLf,
        totalStoneTons: acc.totalStoneTons, // TODO: Add stone calculation
      }
    },
    { totalConcreteCy: 0, totalRebarLf: 0, totalStoneTons: 0 }
  )

  return (
    <div className="flex h-full flex-col bg-background">
      {/* Header */}
      <div className="border-b border-border px-4 py-3">
        <h2 className="text-lg font-semibold text-foreground">Quantities</h2>
        <p className="text-xs text-muted-foreground">Real-time project totals</p>
      </div>

      {/* Areas List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {areas.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="rounded-full bg-secondary p-4 mb-3">
              <svg
                className="h-8 w-8 text-muted-foreground"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                />
              </svg>
            </div>
            <p className="text-sm text-muted-foreground mb-1">No areas yet</p>
            <p className="text-xs text-muted-foreground">
              Add segments to see calculations
            </p>
          </div>
        ) : (
          areas.map((area) => (
            <AreaCard
              key={area.id}
              area={area}
              onEdit={() => onEditArea(area.id)}
              onDelete={() => onDeleteArea(area.id)}
            />
          ))
        )}
      </div>

      {/* Project Totals */}
      <div className="border-t border-border bg-card p-4">
        <div className="mb-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Project Totals
          </h3>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between rounded-lg bg-primary/10 px-4 py-3">
            <span className="text-sm font-medium text-foreground">Concrete</span>
            <span className="text-lg font-bold text-primary">
              {projectTotals.totalConcreteCy.toFixed(2)} yd³
            </span>
          </div>
          {projectTotals.totalStoneTons > 0 && (
            <div className="flex items-center justify-between rounded-lg bg-secondary px-4 py-3">
              <span className="text-sm font-medium text-foreground">Stone</span>
              <span className="text-lg font-bold text-foreground">
                {projectTotals.totalStoneTons.toFixed(2)} tons
              </span>
            </div>
          )}
          {projectTotals.totalRebarLf > 0 && (
            <div className="flex items-center justify-between rounded-lg bg-secondary px-4 py-3">
              <span className="text-sm font-medium text-foreground">Rebar</span>
              <span className="text-lg font-bold text-foreground">
                {Math.round(projectTotals.totalRebarLf).toLocaleString()} LF
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
