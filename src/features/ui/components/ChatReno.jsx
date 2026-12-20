import { useEffect, useRef, useState } from 'react'

const QUICK_QUESTIONS = [
  'Â¿CÃ³mo agito la bola?',
  'Â¿CÃ³mo enciendo las luces?',
  'Â¿CÃ³mo pongo la mÃºsica?',
  'Â¿QuÃ© hace esta app?',
]

const INITIAL_MESSAGES = [
  {
    role: 'model',
    text: 'Hola, soy Rodolfo ðŸ¦Œ. Estoy aquÃ­ para ayudarte. Â¿QuÃ© quieres saber sobre esta felicitaciÃ³n?',
  },
]

export default function ChatReno() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const messagesRef = useRef(null)

  useEffect(() => {
    const node = messagesRef.current
    if (node) node.scrollTop = node.scrollHeight
  }, [messages, loading, open])

  const sendMessage = async (text) => {
    const message = text.trim()
    if (!message || loading) return

    const nextMessages = [...messages, { role: 'user', text: message }]
    setMessages(nextMessages)
    setInput('')
    setLoading(true)

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 20000)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          history: messages.filter((item) => item.role === 'user' || item.role === 'model'),
        }),
        signal: controller.signal,
      })

      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.error || 'Error')
      }

      setMessages((current) => [...current, { role: 'model', text: data.reply }])
    } catch (error) {
      const detail = String(error?.message || '').trim()
      setMessages((current) => [
        ...current,
        {
          role: 'model',
          text: detail && detail !== 'Error' ? `No pude responder: ${detail}` : 'Ahora mismo no puedo responder. Revisa que la clave GEMINI_API_KEY estÃ© configurada en Vercel y vuelve a intentarlo.',
        },
      ])
    } finally {
      clearTimeout(timeoutId)
      setLoading(false)
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    await sendMessage(input)
  }

  return (
    <div className="chat-reno">
      <button
        type="button"
        className="chat-reno__toggle"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={open ? 'Cerrar chat de Rodolfo' : 'Abrir chat de Rodolfo'}
      >
        <span className="chat-reno__toggle-icon">ðŸ¦Œ</span>
        <span className="chat-reno__toggle-text">Ayuda</span>
      </button>

      {open ? (
        <section className="chat-reno__panel" aria-label="Chat con Rodolfo">
          <div className="chat-reno__header">
            <div>
              <p className="chat-reno__title">Rodolfo</p>
              <p className="chat-reno__subtitle">Tu reno guÃ­a</p>
            </div>
            <button type="button" className="chat-reno__close" onClick={() => setOpen(false)} aria-label="Cerrar chat">
              Ã—
            </button>
          </div>

          <div className="chat-reno__messages" aria-live="polite" ref={messagesRef}>
            {messages.map((item, index) => (
              <p key={index} className={`chat-reno__message chat-reno__message--${item.role}`}>
                {item.text}
              </p>
            ))}
            {loading ? <p className="chat-reno__message chat-reno__message--model">Rodolfo estÃ¡ pensando...</p> : null}
          </div>

          <div className="chat-reno__quick">
            {QUICK_QUESTIONS.map((question) => (
              <button key={question} type="button" className="chat-reno__quick-button" onClick={() => sendMessage(question)}>
                {question}
              </button>
            ))}
          </div>

          <form className="chat-reno__form" onSubmit={handleSubmit}>
            <label className="chat-reno__label" htmlFor="reno-input">Escribe tu pregunta</label>
            <div className="chat-reno__input-row">
              <input
                id="reno-input"
                className="chat-reno__input"
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="PregÃºntale a Rodolfo..."
                maxLength={300}
              />
              <button type="submit" className="chat-reno__send" disabled={loading}>
                Enviar
              </button>
            </div>
          </form>
        </section>
      ) : null}
    </div>
  )
}
