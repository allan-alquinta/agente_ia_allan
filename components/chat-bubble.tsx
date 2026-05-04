'use client'

interface ChatBubbleProps {
  role: 'user' | 'assistant'
  content: string
  isLoading?: boolean
}

export function ChatBubble({ role, content, isLoading }: ChatBubbleProps) {
  const isUser = role === 'user'

  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar */}
      <div
        className={`mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
          isUser
            ? 'bg-primary text-primary-foreground'
            : 'bg-secondary text-secondary-foreground'
        }`}
      >
        {isUser ? 'TÚ' : 'IA'}
      </div>

      {/* Message Bubble */}
      <div className={`flex max-w-xs flex-col gap-1 lg:max-w-md`}>
        <div
          className={`rounded-2xl px-4 py-3 ${
            isUser
              ? 'bg-primary text-primary-foreground rounded-br-none'
              : 'bg-card border border-border text-foreground rounded-bl-none'
          }`}
        >
          <p className="text-sm leading-relaxed">{content}</p>
        </div>
        {isLoading && (
          <div className="flex items-center gap-1 px-1">
            <div className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce" />
            <div className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce animation-delay-100" />
            <div className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce animation-delay-200" />
          </div>
        )}
      </div>
    </div>
  )
}
