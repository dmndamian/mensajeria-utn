import ChatListItem from './ChatListItem.jsx'

export default function ChatList({ chats }) {
  if (chats.length === 0) return <p className="empty">No se encontraron chats.</p>

  return (
    <nav className="chat-list" aria-label="Conversaciones">
      <ul>
        {chats.map((chat) => (
          <li key={chat.id}>
            <ChatListItem chat={chat} />
          </li>
        ))}
      </ul>
    </nav>
  )
}
