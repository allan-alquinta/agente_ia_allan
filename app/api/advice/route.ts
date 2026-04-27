import { NextResponse } from 'next/server'

type AdviceRequest = {
  question?: string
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

  if (!question) {
    return NextResponse.json({ error: 'Escribe una pregunta antes de enviar.' }, { status: 400 })
  }

  const apiKey = process.env.OPENAI_API_KEY

  if (!apiKey) {
    return NextResponse.json({ advice: makeLocalAdvice(question) })
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'Eres un coach amable que responde en español con consejos prácticos y acogedores.',
          },
          {
            role: 'user',
            content: `Dame un consejo breve y útil para esta pregunta: ${question}`,
          },
        ],
        temperature: 0.8,
        max_tokens: 250,
      }),
    })

    if (!response.ok) {
      throw new Error('API de OpenAI no respondió correctamente')
    }

    const data = await response.json()
    const advice = data?.choices?.[0]?.message?.content?.trim() || makeLocalAdvice(question)

    return NextResponse.json({ advice })
  } catch (error) {
    return NextResponse.json({ advice: makeLocalAdvice(question), error: 'No se pudo usar OpenAI. Se muestra una respuesta local.' })
  }
}

