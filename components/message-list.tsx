'use client'

import { useEffect, useRef } from 'react'
import { ChatBubble } from './chat-bubble'
import { TypingIndicator } from './typing-indicator'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

interface MessageListProps {
  messages: Message[]
  isLoading?: boolean
}

export function MessageList({ messages, isLoading }: MessageListProps) {
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  if (messages.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-border bg-secondary/30 p-8 text-center">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-foreground">Bienvenido al Coach IA</h3>
          <p className="text-sm text-muted-foreground">
            Haz una pregunta sobre carrera, relaciones, estrés o cualquier desafío personal.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      {messages.map((message, index) => (
        <div key={`${message.role}-${index}`} className="animate-fade-in">
          <ChatBubble
            role={message.role}
            content={message.content}
            isLoading={false}
          />
        </div>
      ))}
      {isLoading && (
        <div className="animate-fade-in">
          <ChatBubble role="assistant" content="" isLoading={true} />
          <TypingIndicator />
        </div>
      )}
      <div ref={endRef} />
    </div>
  )
}
