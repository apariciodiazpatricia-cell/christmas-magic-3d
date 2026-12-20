import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { GoogleGenAI } from '@google/genai'

const SYSTEM_INSTRUCTION = `Eres Rodolfo, un reno navideño amable, cálido y cercano. Ayudas a los visitantes de una felicitación navideña interactiva creada por Patricia Aparicio.

La aplicación funciona así:
- "Agitar la bola": mueve la nieve dentro de la bola. También funciona si agitas el móvil (puede pedir permiso de movimiento).
- "Apagar luces / Encender luces": cambia la iluminación de la escena.
- "Reproducir música / Pausar música": reproduce una melodía navideña. Hay que activar el sonido del dispositivo.
- "Leer mensaje": muestra un mensaje navideño aleatorio.
- Hay una estrella fugaz que gira alrededor de la bola.
- El botón "Volver al inicio" regresa a la felicitación principal.

Responde en español, breve, claro y con tono humano y navideño. Si te preguntan algo fuera de la app, responde con amabilidad y redirige suavemente a cómo usar la felicitación.`

function chatDevApi() {
  return {
    name: 'chat-dev-api',
    configureServer(server) {
      server.middlewares.use('/api/chat', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: 'Method not allowed' }))
          return
        }

        const env = loadEnv(server.config.mode, globalThis.process.cwd(), '')
        const apiKey = (env.GEMINI_API_KEY || '').replace(/^\uFEFF/, '').trim()
        if (!apiKey || apiKey === 'PEGA_AQUI_TU_CLAVE_DE_GEMINI') {
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: 'Falta configurar GEMINI_API_KEY en .env.' }))
          return
        }

        try {
          let body = ''
          for await (const chunk of req) body += chunk
          const parsed = JSON.parse(body || '{}')
          const message = typeof parsed.message === 'string' ? parsed.message.trim() : ''
          const history = Array.isArray(parsed.history) ? parsed.history : []

          if (!message) {
            res.statusCode = 400
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: 'Mensaje vacío.' }))
            return
          }

          const ai = new GoogleGenAI({ apiKey })
          const contents = [
            ...history
              .filter((item) => item && (item.role === 'user' || item.role === 'model') && typeof item.text === 'string')
              .slice(-10)
              .map((item) => ({ role: item.role, parts: [{ text: item.text }] })),
            { role: 'user', parts: [{ text: message }] },
          ]

          const response = await ai.models.generateContent({
            model: (env.GEMINI_MODEL || 'gemini-3.5-flash-lite').trim(),
            config: {
              systemInstruction: SYSTEM_INSTRUCTION,
              maxOutputTokens: 250,
            },
            contents,
          })

          res.statusCode = 200
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ reply: response.text || 'No pude responder ahora mismo, pero puedo ayudarte con la bola de nieve.' }))
        } catch {
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: 'No pude conectar con el reno ahora mismo. Intenta de nuevo.' }))
        }
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), chatDevApi()],
  server: {
    host: true,
  },
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 900,
  },
})
