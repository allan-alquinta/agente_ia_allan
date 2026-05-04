'use client'

import { FormEvent, useEffect, useState, useTransition } from 'react'
import { MessageList } from './message-list'

type ChatMessage = {
  role: 'user' | 'assistant'
  content: string
}

export default function AdviceForm() {
  const [question, setQuestion] = useState('')
  const [advice, setAdvice] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [history, setHistory] = useState<ChatMessage[]>([])
  const [isPending, startTransition] = useTransition()

  useEffect(() => {
    const saved = window.localStorage.getItem('advice-history')
    if (saved) {
      try {
        setHistory(JSON.parse(saved))
      } catch {
        window.localStorage.removeItem('advice-history')
      }
    }
  }, [])

  const saveHistory = (nextHistory: ChatMessage[]) => {
    setHistory(nextHistory)
    window.localStorage.setItem('advice-history', JSON.stringify(nextHistory))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setAdvice(null)

    const trimmedQuestion = question.trim()
    if (!trimmedQuestion) {
      setError('Escribe una pregunta para recibir asesoramiento.')
      return
    }

    startTransition(async () => {
      try {
        const response = await fetch('/api/advice', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ question: trimmedQuestion, history }),
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data?.error || 'No se pudo obtener la respuesta')
        }

        const answer = data.advice ?? 'Lo siento, no se pudo generar una respuesta.'
        setAdvice(answer)
        setError(data.error ?? null)

        const nextHistory = [
          ...history,
          { role: 'user', content: trimmedQuestion },
          { role: 'assistant', content: answer },
        ].slice(-12)

        saveHistory(nextHistory)
        setQuestion('')
      } catch (error) {
        setError(error instanceof Error ? error.message : 'Error inesperado.')
      }
    })
  }

  const handleReset = () => {
    setQuestion('')
    setAdvice(null)
    setError(null)
    setHistory([])
    window.localStorage.removeItem('advice-history')
  }

  // Combine history with current advice for display
  const displayMessages = [...history]
  if (advice) {
    displayMessages.push({ role: 'assistant', content: advice })
  }

  return (
    <div className="flex h-full flex-col gap-6 p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
        <div className="flex-1">
          <h2 className="text-lg font-semibold text-foreground">Conversa con tu Coach</h2>
          <p className="text-xs text-muted-foreground">
            {history.length > 0 ? `${Math.ceil(history.length / 2)} mensajes en esta sesión` : 'Inicia tu consulta'}
          </p>
        </div>
        {history.length > 0 && (
          <button
            type="button"
            onClick={handleReset}
            className="rounded-lg border border-border bg-secondary/50 px-3 py-1.5 text-xs font-medium text-muted-foreground transition hover:bg-secondary hover:text-foreground whitespace-nowrap"
          >
            Limpiar
          </button>
        )}
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto rounded-xl bg-secondary/20 p-3 sm:p-4">
        <MessageList
          messages={history.slice(-10)}
          isLoading={isPending && !advice}
        />
      </div>

      {/* Error Display */}
      {error && (
        <div className="animate-slide-in-up rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </div>
      )}

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="space-y-2 sm:space-y-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-2">
          <textarea
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Escribe tu pregunta aquí..."
            className="flex-1 resize-none rounded-lg border border-input bg-background px-3 py-2 sm:px-4 sm:py-3 text-sm text-foreground placeholder-muted-foreground transition outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            rows={2}
          />
          <button
            type="submit"
            disabled={isPending}
            className="inline-flex items-center justify-center rounded-lg bg-primary px-4 sm:px-6 py-2 sm:py-3 font-medium text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed h-fit whitespace-nowrap"
          >
            {isPending ? (
              <>
                <span className="inline-flex h-3 w-3 sm:h-4 sm:w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Pensando...</span>
                <span className="sm:hidden">IA</span>
              </>
            ) : (
              <>
                <span className="hidden sm:inline">Enviar</span>
                <span className="sm:hidden">✓</span>
              </>
            )}
          </button>
        </div>
        <p className="text-xs text-muted-foreground text-center sm:text-left">
          Para asuntos serios, consulta profesionales.
        </p>
      </form>
    </div>
  )
}

