'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import {
  ChevronDown,
  Save,
  FolderOpen,
  Plus,
  Download,
  Settings,
  HelpCircle,
  User,
  LogOut,
} from 'lucide-react'

interface HeaderProps {
  projectName: string
  onProjectNameChange: (name: string) => void
  onSave: () => void
  onNewProject: () => void
  onExport: () => void
}

export function Header({
  projectName,
  onProjectNameChange,
  onSave,
  onNewProject,
  onExport,
}: HeaderProps) {
  const [isEditingName, setIsEditingName] = useState(false)

  return (
    <header className="flex h-14 items-center justify-between border-b border-border bg-card px-4">
      <div className="flex items-center gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-primary-foreground font-bold text-sm">
            TFC
          </div>
          <span className="hidden font-semibold text-foreground sm:inline">
            Total Foundation Calculator
          </span>
        </div>

        {/* Project Name */}
        <div className="hidden items-center gap-2 md:flex">
          <span className="text-muted-foreground">/</span>
          {isEditingName ? (
            <Input
              value={projectName}
              onChange={(e) => onProjectNameChange(e.target.value)}
              onBlur={() => setIsEditingName(false)}
              onKeyDown={(e) => e.key === 'Enter' && setIsEditingName(false)}
              className="h-7 w-48 bg-input"
              autoFocus
            />
          ) : (
            <button
              onClick={() => setIsEditingName(true)}
              className="rounded px-2 py-1 text-sm text-foreground hover:bg-secondary"
            >
              {projectName || 'Untitled Project'}
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* Quick Actions */}
        <Button variant="ghost" size="sm" onClick={onSave}>
          <Save className="mr-2 h-4 w-4" />
          <span className="hidden sm:inline">Save</span>
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm">
              <FolderOpen className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Projects</span>
              <ChevronDown className="ml-1 h-3 w-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem onClick={onNewProject}>
              <Plus className="mr-2 h-4 w-4" />
              New Project
            </DropdownMenuItem>
            <DropdownMenuItem>
              <FolderOpen className="mr-2 h-4 w-4" />
              Open Project
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={onExport}>
              <Download className="mr-2 h-4 w-4" />
              Export PDF
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onExport}>
              <Download className="mr-2 h-4 w-4" />
              Export CSV
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="hidden h-6 w-px bg-border md:block" />

        {/* Help */}
        <Button variant="ghost" size="icon" className="hidden md:flex">
          <HelpCircle className="h-4 w-4" />
        </Button>

        {/* Settings */}
        <Button variant="ghost" size="icon" className="hidden md:flex">
          <Settings className="h-4 w-4" />
        </Button>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <User className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              Account Settings
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              Preferences
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
