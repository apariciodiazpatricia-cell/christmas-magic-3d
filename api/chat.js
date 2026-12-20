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

export default async function handler(request) {
  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  const apiKey = globalThis.process.env.GEMINI_API_KEY
  if (!apiKey) {
    return new Response(JSON.stringify({ error: 'Falta configurar GEMINI_API_KEY.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  try {
    const body = await request.json()
    const message = typeof body.message === 'string' ? body.message.trim() : ''
    const history = Array.isArray(body.history) ? body.history : []

    if (!message) {
      return new Response(JSON.stringify({ error: 'Mensaje vacío.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      })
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

    return new Response(JSON.stringify({ reply: text }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch {
    return new Response(JSON.stringify({ error: 'No pude conectar con el reno ahora mismo. Intenta de nuevo.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}

