import { useEffect, useRef } from 'react'
import MessageBubble from './MessageBubble.jsx'

export default function MessageList({ messages, isTyping }) {
  const listRef = useRef(null)

  useEffect(() => {
    listRef.current.scrollTop = listRef.current.scrollHeight
  }, [messages.length, isTyping])

  return (
    <div className="messages" ref={listRef} role="log" aria-label="Mensajes">
      {messages.length === 0 && <p className="empty">Escribí el primer mensaje 👋</p>}
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}
      {isTyping && <p className="bubble">Escribiendo…</p>}
    </div>
  )
}
