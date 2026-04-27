import AdviceForm from '../components/advice-form'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#f8efe7] text-slate-900">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto mb-12 max-w-3xl rounded-3xl border border-slate-200 bg-white/90 p-10 shadow-xl shadow-slate-200/30 backdrop-blur-xl">
          <div className="flex items-center justify-center gap-3 text-slate-900">
            <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-rose-100 text-rose-600 shadow-inner shadow-rose-200/70">
              <span className="text-2xl">✨</span>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-rose-500">Asesoría con IA</p>
              <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">Pregúntale a tu entrenador de IA</h1>
            </div>
          </div>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600">
            Escribe cualquier duda sobre carrera, relaciones, crecimiento personal o desafíos de la vida. La IA te dará una respuesta clara, cercana y práctica.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-start">
          <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-8 shadow-xl shadow-slate-200/40 backdrop-blur-xl">
            <AdviceForm />
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-rose-50/80 p-8 shadow-xl shadow-rose-200/30 backdrop-blur-xl">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.3em] text-rose-500">Inspiración</p>
              <h2 className="text-2xl font-semibold text-slate-900">Qué incluye esta app</h2>
              <ul className="space-y-3 text-slate-700">
                <li>Formulario de asesoramiento con experiencia móvil primero.</li>
                <li>Botón de acción cálido con estado de carga.</li>
                <li>Tarjeta de respuesta clara con animación de escritura.</li>
                <li>Estilo moderno, limpio y acogedor.</li>
              </ul>
              <p className="text-slate-600">Usa la aplicación para recibir consejos rápidos y amigables sobre cualquier situación personal o profesional.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

