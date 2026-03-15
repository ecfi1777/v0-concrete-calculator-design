export type CalculatorType =
  | 'footings'
  | 'walls'
  | 'grade_beam'
  | 'curb'
  | 'slab'
  | 'pier_pad'
  | 'cylinder'
  | 'steps'

export interface Segment {
  id: string
  feet: number
  inches: number
  fraction: '0' | '1/4' | '1/2' | '3/4'
}

export interface Section {
  id: string
  name: string
  lengthFt: number
  lengthIn: number
  widthFt: number
  widthIn: number
  thicknessIn: number
  includeStone: boolean
  stoneDepthIn?: number
  sqft?: number
  volumeCy?: number
  stoneTons?: number
}

export interface RebarConfig {
  hEnabled: boolean
  hBarSize: '#3' | '#4' | '#5' | '#6'
  hNumRows: number
  hOverlapIn: number
  hWastePct: number
  hTotalLf?: number
  vEnabled: boolean
  vBarSize: '#3' | '#4' | '#5' | '#6'
  vSpacingIn: number
  vBarHeightFt: number
  vBarHeightIn: number
  vOverlapIn: number
  vWastePct: number
  vTotalLf?: number
  gridEnabled: boolean
  gridBarSize: '#3' | '#4' | '#5' | '#6'
  gridSpacingIn: number
  gridOverlapIn: number
  gridWastePct: number
  gridTotalLf?: number
}

export interface Area {
  id: string
  name: string
  calculatorType: CalculatorType
  segments: Segment[]
  sections: Section[]
  inputs: Record<string, number | boolean | string>
  rebarEnabled: boolean
  rebarConfig?: RebarConfig
  stoneEnabled: boolean
  wastePct: number
  totalLinearFt?: number
  totalSqft?: number
  footingVolumeCy?: number
  wallVolumeCy?: number
  totalVolumeCy?: number
}

export interface Project {
  id: string
  name: string
  notes?: string
  areas: Area[]
  totalConcreteCy: number
  totalStoneTons: number
  totalRebarLf: number
}

export const calculatorTypeLabels: Record<CalculatorType, string> = {
  footings: 'Footings',
  walls: 'Walls',
  grade_beam: 'Grade Beams',
  curb: 'Curb & Gutter',
  slab: 'Slabs',
  pier_pad: 'Pier Pads',
  cylinder: 'Cylinders',
  steps: 'Steps',
}

export const calculatorTypeIcons: Record<CalculatorType, string> = {
  footings: '⊥',
  walls: '▯',
  grade_beam: '═',
  curb: '⌐',
  slab: '□',
  pier_pad: '◫',
  cylinder: '○',
  steps: '⊏',
}
