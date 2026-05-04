import AdviceForm from '../components/advice-form'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 space-y-2">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-accent" />
            <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
              Tu Coach IA Personal
            </h1>
          </div>
          <p className="text-muted-foreground">
            Consejos claros y prácticos sobre carrera, relaciones y crecimiento personal
          </p>
        </div>

        {/* Main Chat Area */}
        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          {/* Left Sidebar */}
          <div className="order-2 space-y-4 lg:order-1">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-primary">
                Temas disponibles
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="inline-flex h-2 w-2 rounded-full bg-accent" />
                  Desarrollo de carrera
                </li>
                <li className="flex items-center gap-2">
                  <span className="inline-flex h-2 w-2 rounded-full bg-accent" />
                  Relaciones personales
                </li>
                <li className="flex items-center gap-2">
                  <span className="inline-flex h-2 w-2 rounded-full bg-accent" />
                  Manejo del estrés
                </li>
                <li className="flex items-center gap-2">
                  <span className="inline-flex h-2 w-2 rounded-full bg-accent" />
                  Crecimiento personal
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-primary">
                Cómo funciona
              </h3>
              <ol className="space-y-2 text-xs text-muted-foreground">
                <li className="flex gap-2">
                  <span className="inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                    1
                  </span>
                  Escribe tu pregunta
                </li>
                <li className="flex gap-2">
                  <span className="inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                    2
                  </span>
                  El coach analiza
                </li>
                <li className="flex gap-2">
                  <span className="inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                    3
                  </span>
                  Recibes consejo
                </li>
              </ol>
            </div>
          </div>

          {/* Chat Area */}
          <div className="order-1 lg:order-2">
            <div className="rounded-2xl border border-border bg-card shadow-xl">
              <AdviceForm />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 border-t border-border pt-8 text-center">
          <p className="text-xs text-muted-foreground">
            Las respuestas son orientativas. Para asuntos serios, consulta profesionales especializados.
          </p>
        </div>
      </div>
    </main>
  )
}


