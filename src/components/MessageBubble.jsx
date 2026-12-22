import { formatTime } from '../utils/format.js'

export default function MessageBubble({ message }) {
  return (
    <div className={`bubble ${message.fromMe ? 'bubble--mine' : ''}`}>
      <span className="sr-only">{message.fromMe ? 'Vos: ' : 'Contacto: '}</span>
      <p>{message.text}</p>
      <time>{formatTime(message.time)}</time>
    </div>
  )
}
