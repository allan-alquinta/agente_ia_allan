'use client'

import { FormEvent, useEffect, useState, useTransition } from 'react'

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

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="block text-sm font-medium text-slate-800">Tu pregunta</label>
          {history.length > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-50"
            >
              Reiniciar conversación
            </button>
          )}
        </div>

        <textarea
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="¿En qué necesitas ayuda hoy?"
          className="min-h-[180px] w-full rounded-3xl border border-slate-300 bg-slate-50 px-5 py-4 text-base text-slate-900 shadow-sm outline-none transition focus:border-rose-400 focus:ring-4 focus:ring-rose-100"
        />

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-600">Recibirás una respuesta breve y práctica en segundos.</p>
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-full bg-rose-500 px-6 py-3 text-white transition hover:bg-rose-600 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isPending}
          >
            {isPending ? 'Generando...' : 'Obtener asesoramiento'}
          </button>
        </div>
      </form>

      {history.length > 0 && (
        <div className="space-y-4 rounded-[2rem] border border-slate-200 bg-slate-50 p-6 text-slate-700 shadow-xl shadow-slate-200/20">
          <p className="text-sm uppercase tracking-[0.25em] text-rose-500">Historial de conversación</p>
          <div className="space-y-4">
            {history.map((item, index) => (
              <div key={`${item.role}-${index}`} className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{item.role === 'user' ? 'Tú' : 'Coach'}</p>
                <p className="mt-2 text-sm leading-7 text-slate-800">{item.content}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {error && (
        <div className="rounded-3xl border border-rose-200 bg-rose-50 p-6 text-rose-800">{error}</div>
      )}
      {advice ? (
        <div className="rounded-[2rem] border border-slate-200 bg-slate-950/95 p-8 text-white shadow-xl shadow-slate-950/20">
          <p className="text-sm uppercase tracking-[0.25em] text-rose-300">Respuesta de tu coach</p>
          <div className="mt-4 space-y-4 text-lg leading-8">
            <p>{advice}</p>
          </div>
        </div>
      ) : (
        <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 text-slate-700">
          <p className="text-base">Escribe tu pregunta y pulsa <strong>Obtener asesoramiento</strong> para ver la respuesta aquí.</p>
        </div>
      )}
    </div>
  )
}

