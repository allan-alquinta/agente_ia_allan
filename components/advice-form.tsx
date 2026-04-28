'use client'

import { FormEvent, useState, useTransition } from 'react'

export default function AdviceForm() {
  const [question, setQuestion] = useState('')
  const [advice, setAdvice] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setAdvice(null)

    if (!question.trim()) {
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
          body: JSON.stringify({ question: question.trim() }),
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data?.error || 'No se pudo obtener la respuesta')
        }

        setAdvice(data.advice ?? 'Lo siento, no se pudo generar una respuesta.')
        setError(data.error ?? null)
      } catch (error) {
        setError(error instanceof Error ? error.message : 'Error inesperado.')
      }
    })
  }

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        <label className="block text-sm font-medium text-slate-800">Tu pregunta</label>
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

