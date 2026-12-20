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

function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body)
    } catch {
      return {}
    }
  }
  return new Promise((resolve) => {
    let data = ''
    req.on('data', (chunk) => {
      data += chunk
    })
    req.on('end', () => {
      try {
        resolve(JSON.parse(data || '{}'))
      } catch {
        resolve({})
      }
    })
    req.on('error', () => resolve({}))
  })
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' })
    return
  }

  const apiKey = globalThis.process.env.GEMINI_API_KEY
  if (!apiKey) {
    res.status(500).json({ error: 'Falta configurar GEMINI_API_KEY en Vercel.' })
    return
  }

  try {
    const body = await readBody(req)
    const message = typeof body.message === 'string' ? body.message.trim() : ''
    const history = Array.isArray(body.history) ? body.history : []

    if (!message) {
      res.status(400).json({ error: 'Mensaje vacío.' })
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
      model: globalThis.process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        maxOutputTokens: 250,
      },
      contents,
    })

    const text = response.text || 'No pude responder ahora mismo, pero puedo ayudarte con la bola de nieve.'
    res.status(200).json({ reply: text })
  } catch (error) {
    const raw = String(error?.message || error || '')
    const safe = raw.replaceAll(apiKey, '[REDACTED]').slice(0, 180)
    res.status(500).json({ error: safe || 'No pude conectar con el reno ahora mismo. Intenta de nuevo.' })
  }
}
