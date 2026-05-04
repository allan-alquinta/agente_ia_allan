import AdviceForm from '../components/advice-form'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Header */}
        <div className="mb-8 sm:mb-12 space-y-2">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-gradient-to-br from-primary to-accent" />
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground">
              Tu Coach IA
            </h1>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground">
            Consejos claros y prácticos sobre tu vida
          </p>
        </div>

        {/* Main Chat Area */}
        <div className="grid gap-4 sm:gap-6 lg:grid-cols-[1fr_1.2fr]">
          {/* Left Sidebar - Hidden on mobile, visible from lg */}
          <div className="order-2 hidden space-y-4 lg:order-1 lg:block">
            <div className="rounded-2xl border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="mb-3 sm:mb-4 text-xs sm:text-sm font-semibold uppercase tracking-wide text-primary">
                Temas disponibles
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="inline-flex h-2 w-2 rounded-full bg-accent flex-shrink-0" />
                  Desarrollo de carrera
                </li>
                <li className="flex items-center gap-2">
                  <span className="inline-flex h-2 w-2 rounded-full bg-accent flex-shrink-0" />
                  Relaciones personales
                </li>
                <li className="flex items-center gap-2">
                  <span className="inline-flex h-2 w-2 rounded-full bg-accent flex-shrink-0" />
                  Manejo del estrés
                </li>
                <li className="flex items-center gap-2">
                  <span className="inline-flex h-2 w-2 rounded-full bg-accent flex-shrink-0" />
                  Crecimiento personal
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="mb-3 sm:mb-4 text-xs sm:text-sm font-semibold uppercase tracking-wide text-primary">
                Cómo funciona
              </h3>
              <ol className="space-y-2 text-xs text-muted-foreground">
                <li className="flex gap-2">
                  <span className="inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                    1
                  </span>
                  <span>Escribe tu pregunta</span>
                </li>
                <li className="flex gap-2">
                  <span className="inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                    2
                  </span>
                  <span>El coach analiza</span>
                </li>
                <li className="flex gap-2">
                  <span className="inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                    3
                  </span>
                  <span>Recibes consejo</span>
                </li>
              </ol>
            </div>
          </div>

          {/* Chat Area */}
          <div className="order-1 lg:order-2">
            <div className="rounded-2xl border border-border bg-card shadow-xl overflow-hidden" style={{ height: 'clamp(400px, 60vh, 600px)' }}>
              <AdviceForm />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 sm:mt-12 border-t border-border pt-6 sm:pt-8 text-center">
          <p className="text-xs text-muted-foreground">
            Para asuntos serios, consulta profesionales especializados.
          </p>
        </div>
      </div>
    </main>
  )
}


