import { NextResponse } from 'next/server'

type ChatMessage = {
  role: 'user' | 'assistant'
  content: string
}

type AdviceRequest = {
  question?: string
  history?: ChatMessage[]
}

function makeLocalAdvice(question: string) {
  const normalized = question.toLowerCase()

  if (normalized.includes('trabajo') || normalized.includes('carrera')) {
    return 'Piensa en tus objetivos a largo plazo y en cómo cada paso te acerca a ellos. Divide lo que te preocupa en acciones pequeñas y celebra cada avance, aunque sea pequeño.'
  }

  if (normalized.includes('relación') || normalized.includes('pareja') || normalized.includes('amor')) {
    return 'Tómate un momento para escuchar tus necesidades y comunicarte con honestidad. Mantén el respeto propio y busca equilibrio entre dar y recibir.'
  }

  if (normalized.includes('ansiedad') || normalized.includes('estrés') || normalized.includes('miedo')) {
    return 'Respira con calma y organiza tus próximas tareas. Un pequeño plan diario puede ayudarte a recuperar el control y reducir la tensión emocional.'
  }

  return 'Confía en ti mismo y en tu proceso. Busca claridad en lo que realmente importa para ti, luego da un primer paso sencillo hacia ese objetivo.'
}

export async function POST(request: Request) {
  const body: AdviceRequest = await request.json().catch(() => ({}))
  const question = String(body.question ?? '').trim()
  const history = Array.isArray(body.history) ? body.history.slice(-12) : []

  if (!question) {
    return NextResponse.json({ error: 'Escribe una pregunta antes de enviar.' }, { status: 400 })
  }

  const apiKey = process.env.GEMINI_API_KEY
  console.log('[v0] GEMINI_API_KEY disponible:', !!apiKey)
  console.log('[v0] API Key length:', apiKey?.length)

  if (!apiKey) {
    console.log('[v0] Usando respuesta local (sin API key)')
    return NextResponse.json({ advice: makeLocalAdvice(question) })
  }

  console.log('[v0] Conectando con Gemini API...')
  const historyText = history
    .map((message) => {
      const speaker = message.role === 'user' ? 'Usuario' : 'Coach'
      return `${speaker}: ${message.content}`
    })
    .join('\n')

  const promptText = `Eres un coach amable que responde en español con consejos prácticos y acogedores. Responde con un consejo breve y útil. ${
    historyText ? `Aquí tienes el historial de conversación:\n${historyText}\n\n` : ''
  }Nueva pregunta: ${question}`

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: promptText,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.8,
            maxOutputTokens: 250,
          },
        }),
      }
    )

    const data = await response.json().catch(() => null)
    console.log('[v0] Gemini response status:', response.status)
    
    if (!response.ok) {
      const message = data?.error?.message || `API de Gemini no respondió correctamente (${response.status})`
      console.log('[v0] Error de Gemini:', message)
      throw new Error(message)
    }

    const advice =
      data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
      makeLocalAdvice(question)

    console.log('[v0] Respuesta de Gemini obtenida, length:', advice?.length)
    return NextResponse.json({ advice })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Error inesperado de Gemini.'
    console.log('[v0] Error en Gemini API:', message)
    return NextResponse.json({ advice: makeLocalAdvice(question), error: `No se pudo usar Gemini: ${message}` })
  }
}

