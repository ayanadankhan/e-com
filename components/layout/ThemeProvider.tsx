"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import type { ThemeProviderProps } from "next-themes"

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider 
      themes={['light', 'dark', 'theme-midnight', 'theme-forest', 'theme-rose', 'theme-ocean', 'theme-sunset']}
      {...props}
    >
      {children}
    </NextThemesProvider>
  )
}
