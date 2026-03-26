"use client"

import { Loader2 } from "lucide-react"

export function LoadingScreen() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background">
      <Loader2 className="h-12 w-12 animate-spin text-primary" />
      <h2 className="mt-4 text-xl font-semibold text-foreground">Loading Salemore...</h2>
      <p className="mt-2 text-sm text-muted-foreground">Please wait while we set things up.</p>
    </div>
  )
}
