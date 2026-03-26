"use client"

import * as React from "react"
import { Moon, Sun, Palette } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu"

export function ThemeToggle() {
  const { setTheme } = useTheme()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Palette className="h-5 w-5" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Mode</DropdownMenuLabel>
        <DropdownMenuItem onClick={() => setTheme("light")}>
          <Sun className="mr-2 h-4 w-4" /> Light
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>
          <Moon className="mr-2 h-4 w-4" /> Dark
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")}>
          System Default
        </DropdownMenuItem>
        
        <DropdownMenuSeparator />
        
        <DropdownMenuLabel>Themes</DropdownMenuLabel>
        <DropdownMenuItem onClick={() => setTheme("theme-midnight")}>
          <div className="mr-2 h-4 w-4 rounded-full bg-slate-900 border border-slate-700" /> Midnight
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("theme-forest")}>
          <div className="mr-2 h-4 w-4 rounded-full bg-emerald-900 border border-emerald-700" /> Forest
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("theme-rose")}>
          <div className="mr-2 h-4 w-4 rounded-full bg-rose-500 border border-rose-300" /> Rose
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("theme-ocean")}>
          <div className="mr-2 h-4 w-4 rounded-full bg-sky-500 border border-sky-300" /> Ocean
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("theme-sunset")}>
          <div className="mr-2 h-4 w-4 rounded-full bg-orange-600 border border-orange-400" /> Sunset
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
