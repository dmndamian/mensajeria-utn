import { useState } from 'react'

export default function MessageForm({ onSend }) {
  const [text, setText] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!text.trim()) return
    onSend(text.trim())
    setText('')
  }

  return (
    <form className="composer" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="message">Mensaje</label>
      <input
        id="message"
        type="text"
        autoComplete="off"
        maxLength={1000}
        placeholder="Escribí un mensaje"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <button type="submit" className="button">Enviar</button>
    </form>
  )
}
