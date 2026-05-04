'use client'

export function TypingIndicator() {
  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-1">
        <div className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce" />
        <div className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce animation-delay-100" />
        <div className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce animation-delay-200" />
      </div>
      <span className="text-xs text-muted-foreground">El coach está escribiendo...</span>
    </div>
  )
}
