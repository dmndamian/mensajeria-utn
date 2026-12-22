import { Link, useLocation, useSearchParams } from 'react-router'
import { useAuth } from '../context/AuthContext.jsx'
import { useChats } from '../context/ChatContext.jsx'
import { normalize } from '../utils/format.js'
import SearchBar from './SearchBar.jsx'
import ChatList from './ChatList.jsx'

export default function Sidebar() {
  const { user, logout } = useAuth()
  const { chats } = useChats()
  const { search } = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()

  const query = searchParams.get('q') ?? ''
  const onlyUnread = searchParams.get('filtro') === 'no-leidos'

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams)
    if (value) next.set(key, value)
    else next.delete(key)
    setSearchParams(next, { replace: true })
  }

  const lastTime = (chat) => chat.messages.at(-1)?.time ?? Infinity
  const visibleChats = chats
    .filter((chat) => normalize(chat.name).includes(normalize(query)))
    .filter((chat) => !onlyUnread || chat.unread > 0)
    .sort((a, b) => lastTime(b) - lastTime(a))

  return (
    <aside className="sidebar">
      <header className="sidebar__header">
        <div className="sidebar__title">
          <h1>Chats</h1>
          <p>Hola, {user.name}</p>
        </div>
        <Link className="button" to={{ pathname: '/chats/nuevo', search }}>Nuevo</Link>
        <button type="button" className="button button--ghost" onClick={logout}>Salir</button>
      </header>

      <SearchBar
        query={query}
        onlyUnread={onlyUnread}
        onQueryChange={(value) => updateParam('q', value)}
        onFilterChange={(unread) => updateParam('filtro', unread ? 'no-leidos' : '')}
      />

      <ChatList chats={visibleChats} />
    </aside>
  )
}
