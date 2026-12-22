import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { useChats } from '../context/ChatContext.jsx'

export default function NewContactPage() {
  const { addChat } = useChats()
  const { search } = useLocation()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', about: '' })
  const [error, setError] = useState('')

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value })
    setError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (form.name.trim().length < 2) {
      setError('El nombre debe tener al menos 2 letras.')
      return
    }
    const id = addChat(form.name.trim(), form.about.trim() || 'Disponible')
    navigate(`/chats/${id}`)
  }

  return (
    <div className="centered">
      <form className="card" onSubmit={handleSubmit} noValidate>
        <h2>Nuevo contacto</h2>
        <label htmlFor="name">Nombre</label>
        <input
          id="name"
          name="name"
          maxLength={40}
          value={form.name}
          onChange={handleChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'contact-error' : undefined}
        />
        {error && <p id="contact-error" className="error" role="alert">{error}</p>}
        <label htmlFor="about">Estado (opcional)</label>
        <input id="about" name="about" maxLength={60} value={form.about} onChange={handleChange} />
        <button type="submit" className="button">Crear chat</button>
        <Link to={{ pathname: '/chats', search }}>Cancelar</Link>
      </form>
    </div>
  )
}
