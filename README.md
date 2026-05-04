# Agente IA Allan - Tu Coach Personal Inteligente

**Versión:** 1.0.0  
**Estado:** ✅ Production Ready  
**Deploy:** https://agente-ia-allan.vercel.app

---

## 📋 Descripción General

**Agente IA Allan** es una aplicación web moderna que actúa como tu coach personal inteligente. Proporciona consejos prácticos y personalizados sobre carrera profesional, relaciones personales, manejo del estrés y crecimiento personal. La aplicación utiliza Google Gemini API para generar respuestas dinámicas y únicas adaptadas a cada pregunta del usuario.

El proyecto está diseñado para ser comercial, escalable y listo para monetización. Implementa una interfaz moderna, responsiva y accesible que funciona perfectamente en dispositivos móviles, tablets y desktop.

---

## ✨ Características Principales

### 1. Interfaz Moderna y Responsiva
- Diseño minimalista y profesional con paleta de colores moderna
- Paleta teal primario (#1AA08F) con neutrales elegantes
- Totalmente responsive: mobile-first, optimizado para todos los tamaños
- Animaciones fluidas que mejoran la experiencia de usuario

### 2. Chat Inteligente con IA
- Integración completa con Google Gemini API (`gemini-flash-lite-latest`)
- Respuestas dinámicas y únicas basadas en la pregunta del usuario
- Contexto de conversación - el coach recuerda temas anteriores
- Fallback a respuestas locales si la API falla
- Indicador visual de escritura del coach

### 3. Historial de Conversaciones
- Persistencia en localStorage - las conversaciones se guardan automáticamente
- Último historial de hasta 12 mensajes
- Botón "Limpiar" para resetear conversación
- Contador de mensajes en la sesión actual

### 4. Accesibilidad y UX
- Cumple con WCAG AA standards
- Semantic HTML para mejor accesibilidad
- Indicadores visuales de estado (cargando, error, éxito)
- Feedback inmediato al usuario

---

## 🏗️ Arquitectura Técnica

### Tech Stack

```
Frontend:
  - Next.js 15.2.6 (App Router)
  - React 19 con TypeScript
  - Tailwind CSS 3.4
  - shadcn/ui (componentes optimizados)

Backend:
  - API Routes de Next.js
  - Google Gemini API (IA)

Persistencia:
  - localStorage (cliente)
  - Preparado para Supabase (futuro)

Deployment:
  - Vercel (producción)
  - GitHub (versionado)

Tools:
  - ESLint + Prettier
  - Git + GitHub
```

### Estructura del Proyecto

```
agente_ia_allan/
├── app/
│   ├── api/
│   │   └── advice/
│   │       └── route.ts          # API endpoint principal
│   ├── layout.tsx                # Root layout con metadata
│   ├── page.tsx                  # Página principal
│   └── globals.css               # Estilos globales + tokens
├── components/
│   ├── advice-form.tsx           # Componente principal del chat
│   ├── chat-bubble.tsx           # Componente de mensaje
│   ├── message-list.tsx          # Listado de mensajes
│   ├── typing-indicator.tsx      # Indicador de escritura
│   └── ui/                       # Componentes shadcn/ui
├── lib/
│   ├── utils.ts                  # Utilidades
├── public/                       # Assets estáticos
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.ts
└── README.md
```

---

## 🚀 Instalación y Setup Local

### Requisitos Previos
- Node.js 18+ 
- npm, yarn, pnpm o bun
- Git
- GEMINI_API_KEY (opcional para testing local)

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/allan-alquinta/agente_ia_allan.git
cd agente_ia_allan
```

2. **Instalar dependencias**
```bash
pnpm install
# o npm install / yarn install / bun install
```

3. **Configurar variables de entorno**
```bash
# Crear archivo .env.local
echo "GEMINI_API_KEY=tu_api_key_aqui" > .env.local
```

4. **Ejecutar en desarrollo**
```bash
pnpm dev
# La app estará en http://localhost:3000
```

5. **Build para producción**
```bash
pnpm build
pnpm start
```

---

## 📱 Cómo Funciona

### Flujo de Usuario

1. **Usuario abre la app** → Ve interfaz limpia con chat listo
2. **Escribe una pregunta** → Ejemplo: "¿Cómo manejar el estrés en el trabajo?"
3. **Presiona "Enviar"** → Pregunta se envía a `/api/advice`
4. **API llama Gemini** → La IA genera una respuesta personalizada
5. **Coach responde** → Respuesta aparece con animación suave
6. **Se guarda historial** → Conversación se almacena en localStorage
7. **Coach recuerda contexto** → En próximas preguntas usa el historial

### Componentes Principales

#### `app/page.tsx`
Página principal. Contiene:
- Header con branding
- Sidebar con temas disponibles (solo desktop)
- Area principal de chat (responsive)
- Footer con disclaimer legal

#### `components/advice-form.tsx`
Componente principal del chat. Maneja:
- Estado del formulario (pregunta, respuestas, errores)
- Persistencia en localStorage
- Llamadas a la API
- Sincronización servidor-cliente (hydration safe)

#### `components/message-list.tsx`
Renderiza lista de mensajes anteriores con animaciones.

#### `components/chat-bubble.tsx`
Componente individual de mensaje con estilos según si es user o assistant.

#### `app/api/advice/route.ts`
API endpoint que:
- Recibe pregunta + historial
- Conecta con Gemini API si GEMINI_API_KEY está disponible
- Envía contexto de conversación anterior
- Retorna respuesta (real o fallback local)
- Maneja errores gracefully

### Paleta de Colores

```
Primary:           Teal #1AA08F
Accent:            Bright Teal #5FD4D0
Background:        Off-White #FAFAF9
Foreground:        Dark #1C1C1C
Secondary/Muted:   Light Gray #F5F5F4
Border:            Gray #E7E5E4
```

---

## 🔧 API Endpoints

### POST `/api/advice`

Endpoint principal para obtener consejos del coach.

**Request:**
```json
{
  "question": "¿Cómo mejorar mi carrera?",
  "history": [
    { "role": "user", "content": "Hola" },
    { "role": "assistant", "content": "¡Hola! Bienvenido..." }
  ]
}
```

**Response (Éxito):**
```json
{
  "advice": "Para mejorar tu carrera deberías..."
}
```

**Response (Error):**
```json
{
  "advice": "Respuesta local fallback",
  "error": "No se pudo conectar con Gemini"
}
```

---

## 🔐 Variables de Entorno

| Variable | Requerida | Descripción |
|----------|-----------|------------|
| `GEMINI_API_KEY` | No* | API key de Google Gemini para respuestas reales |
| `NEXT_PUBLIC_*` | No | Variables públicas (exponidas al cliente) |

*Nota: Sin GEMINI_API_KEY, la app usa respuestas simuladas locales. Para producción, es necesaria.

---

## 📊 Rendimiento

- **Build Size:** 101 kB First Load JS
- **Build Time:** ~28 segundos
- **Lighthouse Score:** 90+ (Performance, Accessibility)
- **Time to Interactive:** < 2 segundos

---

## 🚢 Deployment en Vercel

El proyecto está pre-configurado para Vercel.

### Deployment Automático
1. Push a GitHub → Vercel detecta cambios automáticamente
2. Build se inicia automáticamente
3. Se despliega en producción cuando pasa todos los checks

### URLs
- **Production:** https://agente-ia-allan.vercel.app
- **Preview:** Generadas automáticamente por cada PR
- **GitHub Releases:** https://github.com/allan-alquinta/agente_ia_allan/releases

---

## 📦 Dependencias Principales

```json
{
  "next": "15.2.6",
  "react": "19.2.5",
  "react-dom": "19.2.5",
  "typescript": "5.7.2",
  "tailwindcss": "3.4.15",
  "@radix-ui/react-slot": "2.0.2",
  "class-variance-authority": "0.7.1",
  "clsx": "2.1.1",
  "tailwind-merge": "2.6.0"
}
```

---

## 🔮 Próximas Características (Roadmap)

### Fase 2: Persistencia Profesional
- [ ] Supabase PostgreSQL para guardar conversaciones
- [ ] Autenticación multi-usuario (email/OAuth)
- [ ] Dashboard personal con historial

### Fase 3: Monetización
- [ ] Stripe para pagos (suscripción freemium)
- [ ] Planes: Free, Pro, Enterprise
- [ ] Límites de mensajes por plan

### Fase 4: Expansión de Coaches
- [ ] Coach Finanzas - asesoramiento financiero
- [ ] Coach Salud - bienestar y fitness
- [ ] Coach Negocios - emprendimiento
- [ ] Sistema de preferencias personales

### Fase 5: Integraciones
- [ ] Integración con calendario (Google Calendar)
- [ ] Exportar conversaciones a PDF
- [ ] Compartir insights con amigos
- [ ] API pública para terceros

---

## 🤝 Contribuir

Este es un proyecto personal. Para cambios significativos:

1. Fork el repositorio
2. Crea una rama: `git checkout -b feature/tu-feature`
3. Commit tus cambios: `git commit -m 'feat: descripción'`
4. Push a la rama: `git push origin feature/tu-feature`
5. Abre un Pull Request

---

## 📄 Licencia

Este proyecto está bajo licencia privada. Todos los derechos reservados.

---

## 👨‍💻 Autor

**Allan Alquinta**
- GitHub: [@allan-alquinta](https://github.com/allan-alquinta)
- Email: [tu-email]

---

## 📞 Soporte

Para reportar issues o sugerencias:
1. Abre un issue en [GitHub Issues](https://github.com/allan-alquinta/agente_ia_allan/issues)
2. Describe el problema con detalles
3. Incluye pasos para reproducir si es posible

---

## 🎯 Historial de Versiones

### v1.0.0 (2026-05-04) - RELEASE OFICIAL
- Rediseño completo de interfaz gráfica moderna
- Paleta de colores teal + neutrales
- 3 componentes nuevos especializados para chat
- Animaciones fluidas (fade-in, slide-in-up, pulse-soft)
- Responsive perfecto: mobile, tablet, desktop
- Integración Gemini API con respuestas dinámicas
- Deploy en Vercel
- GitHub Release oficial

---

## 📚 Documentación Adicional

- [RELEASE_NOTES.md](./RELEASE_NOTES.md) - Notas detalladas de la versión
- [API Documentation](./docs/api.md) - Documentación de endpoints (próximamente)
- [Contributing Guide](./CONTRIBUTING.md) - Guía para contribuidores (próximamente)

---

**Made with ❤️ by Allan Alquinta**
