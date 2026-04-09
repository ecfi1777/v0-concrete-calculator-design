'use client'

import { useState, useCallback } from 'react'
import { Header } from '@/components/calculator/header'
import { CalculatorTabs } from '@/components/calculator/calculator-tabs'
import { AreaSelector } from '@/components/calculator/area-selector'
import { FootingCalculator } from '@/components/calculator/footing-calculator'
import { QuantitiesPanel } from '@/components/calculator/quantities-panel'
import { MobileNav } from '@/components/calculator/mobile-nav'
import { Area, CalculatorType, Project, RebarConfig, calculatorTypeLabels } from '@/types/calculator'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

// Default rebar config
const defaultRebarConfig: RebarConfig = {
  hEnabled: false,
  hBarSize: '#4',
  hNumRows: 2,
  hOverlapIn: 12,
  hWastePct: 10,
  vEnabled: false,
  vBarSize: '#4',
  vSpacingIn: 24,
  vBarHeightFt: 8,
  vBarHeightIn: 0,
  vOverlapIn: 12,
  vWastePct: 10,
  gridEnabled: false,
  gridBarSize: '#4',
  gridSpacingIn: 12,
  gridOverlapIn: 12,
  gridWastePct: 10,
}

// Create a new area with default values
function createArea(calculatorType: CalculatorType, existingAreas: Area[]): Area {
  const typeCount = existingAreas.filter(a => a.calculatorType === calculatorType).length + 1
  return {
    id: crypto.randomUUID(),
    name: `${calculatorTypeLabels[calculatorType]} Area (${typeCount})`,
    calculatorType,
    segments: [],
    sections: [],
    inputs: {},
    rebarEnabled: false,
    rebarConfig: { ...defaultRebarConfig },
    stoneEnabled: false,
    wastePct: 10,
  }
}

export default function FullCalculatorPage() {
  // Project state
  const [projectName, setProjectName] = useState('New Foundation Project')
  const [areas, setAreas] = useState<Area[]>([])
  
  // UI state
  const [activeTab, setActiveTab] = useState<CalculatorType>('footings')
  const [activeAreaId, setActiveAreaId] = useState<string | null>(null)
  const [mobileView, setMobileView] = useState<'calculator' | 'quantities'>('calculator')

  // Get current area
  const currentArea = areas.find(a => a.id === activeAreaId && a.calculatorType === activeTab)

  // Get areas for current tab
  const currentTabAreas = areas.filter(a => a.calculatorType === activeTab)

  // Handle tab change
  const handleTabChange = useCallback((tab: CalculatorType) => {
    setActiveTab(tab)
    const firstArea = areas.find(a => a.calculatorType === tab)
    setActiveAreaId(firstArea?.id || null)
  }, [areas])

  // Add new area
  const handleAddArea = useCallback(() => {
    const newArea = createArea(activeTab, areas)
    setAreas(prev => [...prev, newArea])
    setActiveAreaId(newArea.id)
  }, [activeTab, areas])

  // Update area
  const handleAreaChange = useCallback((updatedArea: Area) => {
    setAreas(prev => prev.map(a => a.id === updatedArea.id ? updatedArea : a))
  }, [])

  // Rename area
  const handleRenameArea = useCallback((areaId: string, name: string) => {
    setAreas(prev => prev.map(a => a.id === areaId ? { ...a, name } : a))
  }, [])

  // Delete area
  const handleDeleteArea = useCallback((areaId: string) => {
    setAreas(prev => {
      const newAreas = prev.filter(a => a.id !== areaId)
      if (activeAreaId === areaId) {
        const nextArea = newAreas.find(a => a.calculatorType === activeTab)
        setActiveAreaId(nextArea?.id || null)
      }
      return newAreas
    })
  }, [activeAreaId, activeTab])

  // Edit area (select it)
  const handleEditArea = useCallback((areaId: string) => {
    const area = areas.find(a => a.id === areaId)
    if (area) {
      setActiveTab(area.calculatorType)
      setActiveAreaId(areaId)
      setMobileView('calculator')
    }
  }, [areas])

  // Save project
  const handleSave = useCallback(() => {
    console.log('Saving project...', { projectName, areas })
  }, [projectName, areas])

  // New project
  const handleNewProject = useCallback(() => {
    setProjectName('New Foundation Project')
    setAreas([])
    setActiveAreaId(null)
  }, [])

  // Export
  const handleExport = useCallback(() => {
    console.log('Exporting...')
  }, [])

  // Build project object for quantities panel
  const project: Project = {
    id: 'local',
    name: projectName,
    areas,
    totalConcreteCy: 0,
    totalStoneTons: 0,
    totalRebarLf: 0,
  }

  // Render calculator based on active tab
  const renderCalculator = () => {
    if (!currentArea) {
      return (
        <div className="flex flex-col items-center justify-center h-full py-20">
          <div className="rounded-full bg-secondary p-6 mb-4">
            <svg
              className="h-12 w-12 text-muted-foreground"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M12 4v16m8-8H4"
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-foreground mb-2">
            No {calculatorTypeLabels[activeTab]} Area Selected
          </h3>
          <p className="text-sm text-muted-foreground mb-4 text-center max-w-sm">
            Create a new area to start calculating {calculatorTypeLabels[activeTab].toLowerCase()} volumes and materials.
          </p>
          <button
            onClick={handleAddArea}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Create {calculatorTypeLabels[activeTab]} Area
          </button>
        </div>
      )
    }

    switch (activeTab) {
      case 'footings':
        return (
          <FootingCalculator
            area={currentArea}
            onAreaChange={handleAreaChange}
          />
        )
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full py-20">
            <div className="rounded-full bg-secondary p-6 mb-4">
              <svg
                className="h-12 w-12 text-muted-foreground"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">
              {calculatorTypeLabels[activeTab]} Calculator
            </h3>
            <p className="text-sm text-muted-foreground text-center max-w-sm">
              This calculator is ready to be implemented following the same pattern as footings.
            </p>
          </div>
        )
    }
  }

  return (
    <div className="flex h-screen flex-col bg-background">
      {/* Header with back button */}
      <div className="flex items-center gap-3 border-b border-border bg-card px-4 py-2">
        <Link href="/">
          <Button variant="ghost" size="sm" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
        </Link>
        <div className="flex-1">
          <Header
            projectName={projectName}
            onProjectNameChange={setProjectName}
            onSave={handleSave}
            onNewProject={handleNewProject}
            onExport={handleExport}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Calculator Panel */}
        <div
          className={cn(
            'flex flex-1 flex-col overflow-hidden',
            mobileView === 'quantities' && 'hidden md:flex'
          )}
        >
          {/* Calculator Tabs */}
          <CalculatorTabs activeTab={activeTab} onTabChange={handleTabChange} />

          {/* Area Selector */}
          <AreaSelector
            areas={areas}
            activeAreaId={activeAreaId}
            calculatorType={activeTab}
            onSelectArea={setActiveAreaId}
            onAddArea={handleAddArea}
            onRenameArea={handleRenameArea}
          />

          {/* Calculator Content */}
          <div className="flex-1 overflow-y-auto pb-20 md:pb-0">
            {renderCalculator()}
          </div>
        </div>

        {/* Quantities Panel */}
        <div
          className={cn(
            'w-full border-l border-border md:w-96 lg:w-[420px]',
            mobileView === 'calculator' && 'hidden md:block'
          )}
        >
          <QuantitiesPanel
            project={project}
            areas={areas}
            onEditArea={handleEditArea}
            onDeleteArea={handleDeleteArea}
          />
        </div>
      </div>

      {/* Mobile Navigation */}
      <MobileNav activeView={mobileView} onViewChange={setMobileView} />
    </div>
  )
}
