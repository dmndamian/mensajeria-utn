import { useState } from 'react'
import { Navigate } from 'react-router'
import { useAuth } from '../context/AuthContext.jsx'

export default function LoginPage() {
  const { user, login } = useAuth()
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  if (user) return <Navigate to="/chats" replace />

  const handleSubmit = (event) => {
    event.preventDefault()
    if (name.trim().length < 2) {
      setError('Ingresá un nombre de al menos 2 letras.')
      return
    }
    login(name.trim())
  }

  return (
    <main className="centered">
      <form className="card" onSubmit={handleSubmit} noValidate>
        <h1>Mensajería</h1>
        <h2>Ingresá tu nombre para empezar</h2>
        <label htmlFor="name">Nombre</label>
        <input
          id="name"
          value={name}
          maxLength={30}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'name-error' : undefined}
          onChange={(event) => {
            setName(event.target.value)
            setError('')
          }}
        />
        {error && <p id="name-error" className="error" role="alert">{error}</p>}
        <button type="submit" className="button">Entrar</button>
      </form>
    </main>
  )
}
