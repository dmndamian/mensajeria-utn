import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <main className="centered">
      <div className="card">
        <h1>404</h1>
        <p>Esta página no existe.</p>
        <Link className="button" to="/chats">Volver a los chats</Link>
      </div>
    </main>
  )
}
