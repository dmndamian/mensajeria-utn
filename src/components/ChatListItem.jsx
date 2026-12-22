import { NavLink, useLocation } from 'react-router'
import { formatTime } from '../utils/format.js'
import Avatar from './Avatar.jsx'

export default function ChatListItem({ chat }) {
  const { search } = useLocation()
  const last = chat.messages.at(-1)

  return (
    <NavLink className="chat-item" to={{ pathname: `/chats/${chat.id}`, search }}>
      <Avatar name={chat.name} />
      <span className="chat-item__body">
        <span className="chat-item__name">{chat.name}</span>
        <span className="chat-item__preview">{last ? last.text : 'Sin mensajes todavía'}</span>
      </span>
      <span className="chat-item__meta">
        {last && <time>{formatTime(last.time)}</time>}
        {chat.unread > 0 && (
          <span className="badge">
            {chat.unread}<span className="sr-only"> sin leer</span>
          </span>
        )}
      </span>
    </NavLink>
  )
}
