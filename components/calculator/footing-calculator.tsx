'use client'

import { useState } from 'react'
import { Area, Segment } from '@/types/calculator'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { SegmentInput } from './segment-input'
import { Plus, Info } from 'lucide-react'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FootingCalculatorProps {
  area: Area
  onAreaChange: (area: Area) => void
}

export function FootingCalculator({ area, onAreaChange }: FootingCalculatorProps) {
  const [rebarOpen, setRebarOpen] = useState(area.rebarEnabled)

  const addSegment = () => {
    const newSegment: Segment = {
      id: crypto.randomUUID(),
      feet: 0,
      inches: 0,
      fraction: '0',
    }
    onAreaChange({
      ...area,
      segments: [...area.segments, newSegment],
    })
  }

  const updateSegment = (index: number, segment: Segment) => {
    const newSegments = [...area.segments]
    newSegments[index] = segment
    onAreaChange({ ...area, segments: newSegments })
  }

  const deleteSegment = (index: number) => {
    const newSegments = area.segments.filter((_, i) => i !== index)
    onAreaChange({ ...area, segments: newSegments })
  }

  const updateInput = (key: string, value: number | boolean) => {
    onAreaChange({
      ...area,
      inputs: { ...area.inputs, [key]: value },
    })
  }

  return (
    <TooltipProvider>
      <div className="space-y-6 p-6">
        {/* Footing Dimensions */}
        <Card className="border-border bg-card">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base font-medium">
                Footing Dimensions
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button className="text-muted-foreground hover:text-foreground">
                      <Info className="h-4 w-4" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="right" className="max-w-xs">
                    <p>Enter the width and depth of your footing cross-section. These dimensions apply to all segments.</p>
                  </TooltipContent>
                </Tooltip>
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="footing-width" className="text-sm text-muted-foreground">
                  Footing Width
                </Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="footing-width"
                    type="number"
                    value={area.inputs.footing_width_in as number || ''}
                    onChange={(e) => updateInput('footing_width_in', parseFloat(e.target.value) || 0)}
                    className="bg-input"
                    placeholder="12"
                  />
                  <span className="text-sm text-muted-foreground">in</span>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="footing-depth" className="text-sm text-muted-foreground">
                  Footing Depth
                </Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="footing-depth"
                    type="number"
                    value={area.inputs.footing_depth_in as number || ''}
                    onChange={(e) => updateInput('footing_depth_in', parseFloat(e.target.value) || 0)}
                    className="bg-input"
                    placeholder="8"
                  />
                  <span className="text-sm text-muted-foreground">in</span>
                </div>
              </div>
            </div>

            {/* Wall Add-on Toggle */}
            <div className="flex items-center justify-between rounded-lg border border-border bg-secondary/30 p-4">
              <div className="space-y-0.5">
                <Label className="text-sm font-medium">Wall Add-on</Label>
                <p className="text-xs text-muted-foreground">Add a wall on top of this footing</p>
              </div>
              <Switch
                checked={area.inputs.wall_enabled as boolean || false}
                onCheckedChange={(checked) => updateInput('wall_enabled', checked)}
              />
            </div>

            {/* Wall Dimensions (conditional) */}
            {area.inputs.wall_enabled && (
              <div className="grid grid-cols-2 gap-4 rounded-lg border border-primary/20 bg-primary/5 p-4">
                <div className="space-y-2">
                  <Label className="text-sm text-muted-foreground">Wall Height</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      value={area.inputs.wall_height_in as number || ''}
                      onChange={(e) => updateInput('wall_height_in', parseFloat(e.target.value) || 0)}
                      className="bg-input"
                      placeholder="96"
                    />
                    <span className="text-sm text-muted-foreground">in</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm text-muted-foreground">Wall Thickness</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      value={area.inputs.wall_thickness_in as number || ''}
                      onChange={(e) => updateInput('wall_thickness_in', parseFloat(e.target.value) || 0)}
                      className="bg-input"
                      placeholder="8"
                    />
                    <span className="text-sm text-muted-foreground">in</span>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Segment Entry */}
        <Card className="border-border bg-card">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base font-medium">
                Linear Segments
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs text-primary">
                  {area.segments.length}
                </span>
              </CardTitle>
              <Button onClick={addSegment} size="sm" className="gap-1">
                <Plus className="h-4 w-4" />
                Add Segment
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {area.segments.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border py-12 text-center">
                <div className="rounded-full bg-secondary p-3 mb-3">
                  <Plus className="h-6 w-6 text-muted-foreground" />
                </div>
                <p className="text-sm text-muted-foreground mb-2">No segments added yet</p>
                <Button onClick={addSegment} variant="secondary" size="sm">
                  Add First Segment
                </Button>
              </div>
            ) : (
              <div className="space-y-2">
                {area.segments.map((segment, index) => (
                  <SegmentInput
                    key={segment.id}
                    segment={segment}
                    index={index}
                    onChange={(s) => updateSegment(index, s)}
                    onDelete={() => deleteSegment(index)}
                  />
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Rebar Add-on */}
        <Collapsible open={rebarOpen} onOpenChange={setRebarOpen}>
          <Card className="border-border bg-card">
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-secondary/30 transition-colors pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-base font-medium">
                    <ChevronDown className={cn(
                      "h-4 w-4 transition-transform",
                      rebarOpen ? "rotate-0" : "-rotate-90"
                    )} />
                    Rebar Add-on
                  </CardTitle>
                  <Switch
                    checked={area.rebarEnabled}
                    onCheckedChange={(checked) => {
                      onAreaChange({ ...area, rebarEnabled: checked })
                      setRebarOpen(checked)
                    }}
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent className="pt-0 space-y-4">
                {/* Horizontal Rebar */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-medium">Horizontal Rebar</Label>
                    <Switch
                      checked={area.rebarConfig?.hEnabled || false}
                      onCheckedChange={(checked) =>
                        onAreaChange({
                          ...area,
                          rebarConfig: { ...area.rebarConfig!, hEnabled: checked },
                        })
                      }
                    />
                  </div>
                  {area.rebarConfig?.hEnabled && (
                    <div className="grid grid-cols-3 gap-3 rounded-lg bg-secondary/30 p-3">
                      <div className="space-y-1">
                        <Label className="text-xs text-muted-foreground">Bar Size</Label>
                        <select
                          className="w-full h-9 rounded-md border border-border bg-input px-3 text-sm"
                          value={area.rebarConfig?.hBarSize || '#4'}
                          onChange={(e) =>
                            onAreaChange({
                              ...area,
                              rebarConfig: { ...area.rebarConfig!, hBarSize: e.target.value as '#3' | '#4' | '#5' | '#6' },
                            })
                          }
                        >
                          <option value="#3">#3</option>
                          <option value="#4">#4</option>
                          <option value="#5">#5</option>
                          <option value="#6">#6</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs text-muted-foreground">Rows</Label>
                        <Input
                          type="number"
                          value={area.rebarConfig?.hNumRows || ''}
                          onChange={(e) =>
                            onAreaChange({
                              ...area,
                              rebarConfig: { ...area.rebarConfig!, hNumRows: parseInt(e.target.value) || 0 },
                            })
                          }
                          className="bg-input"
                          placeholder="2"
                        />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs text-muted-foreground">Waste %</Label>
                        <Input
                          type="number"
                          value={area.rebarConfig?.hWastePct || ''}
                          onChange={(e) =>
                            onAreaChange({
                              ...area,
                              rebarConfig: { ...area.rebarConfig!, hWastePct: parseFloat(e.target.value) || 0 },
                            })
                          }
                          className="bg-input"
                          placeholder="10"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Vertical Rebar */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-medium">Vertical Rebar</Label>
                    <Switch
                      checked={area.rebarConfig?.vEnabled || false}
                      onCheckedChange={(checked) =>
                        onAreaChange({
                          ...area,
                          rebarConfig: { ...area.rebarConfig!, vEnabled: checked },
                        })
                      }
                    />
                  </div>
                  {area.rebarConfig?.vEnabled && (
                    <div className="grid grid-cols-2 gap-3 rounded-lg bg-secondary/30 p-3">
                      <div className="space-y-1">
                        <Label className="text-xs text-muted-foreground">Bar Size</Label>
                        <select
                          className="w-full h-9 rounded-md border border-border bg-input px-3 text-sm"
                          value={area.rebarConfig?.vBarSize || '#4'}
                          onChange={(e) =>
                            onAreaChange({
                              ...area,
                              rebarConfig: { ...area.rebarConfig!, vBarSize: e.target.value as '#3' | '#4' | '#5' | '#6' },
                            })
                          }
                        >
                          <option value="#3">#3</option>
                          <option value="#4">#4</option>
                          <option value="#5">#5</option>
                          <option value="#6">#6</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs text-muted-foreground">Spacing (in)</Label>
                        <Input
                          type="number"
                          value={area.rebarConfig?.vSpacingIn || ''}
                          onChange={(e) =>
                            onAreaChange({
                              ...area,
                              rebarConfig: { ...area.rebarConfig!, vSpacingIn: parseFloat(e.target.value) || 0 },
                            })
                          }
                          className="bg-input"
                          placeholder="24"
                        />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs text-muted-foreground">Bar Height</Label>
                        <div className="flex gap-1">
                          <Input
                            type="number"
                            value={area.rebarConfig?.vBarHeightFt || ''}
                            onChange={(e) =>
                              onAreaChange({
                                ...area,
                                rebarConfig: { ...area.rebarConfig!, vBarHeightFt: parseFloat(e.target.value) || 0 },
                              })
                            }
                            className="bg-input"
                            placeholder="8"
                          />
                          <span className="flex items-center text-xs text-muted-foreground">ft</span>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs text-muted-foreground">Waste %</Label>
                        <Input
                          type="number"
                          value={area.rebarConfig?.vWastePct || ''}
                          onChange={(e) =>
                            onAreaChange({
                              ...area,
                              rebarConfig: { ...area.rebarConfig!, vWastePct: parseFloat(e.target.value) || 0 },
                            })
                          }
                          className="bg-input"
                          placeholder="10"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>

        {/* Waste Percentage */}
        <Card className="border-border bg-card">
          <CardContent className="py-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-sm font-medium">Waste Factor</Label>
                <p className="text-xs text-muted-foreground">Applied to final concrete volume</p>
              </div>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  value={area.wastePct || ''}
                  onChange={(e) => onAreaChange({ ...area, wastePct: parseFloat(e.target.value) || 0 })}
                  className="w-20 bg-input text-center"
                  placeholder="10"
                />
                <span className="text-sm text-muted-foreground">%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </TooltipProvider>
  )
}
