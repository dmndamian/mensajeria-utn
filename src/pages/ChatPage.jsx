import { useEffect } from 'react'
import { Link, Navigate, useLocation, useParams } from 'react-router'
import { useChats } from '../context/ChatContext.jsx'
import Avatar from '../components/Avatar.jsx'
import MessageList from '../components/MessageList.jsx'
import MessageForm from '../components/MessageForm.jsx'

export default function ChatPage() {
  const { chatId } = useParams()
  const { search } = useLocation()
  const { chats, typing, sendMessage, markRead } = useChats()
  const chat = chats.find((item) => item.id === chatId)

  useEffect(() => {
    if (chat?.unread > 0) markRead(chatId)
  }, [chat?.unread, chatId, markRead])

  if (!chat) return <Navigate to="/chats" replace />

  return (
    <section className="chat">
      <header className="chat__header">
        <Link className="button button--ghost chat__back" to={{ pathname: '/chats', search }} aria-label="Volver a la lista">
          ←
        </Link>
        <Avatar name={chat.name} />
        <div className="chat__title">
          <h2>{chat.name}</h2>
          <p>{typing[chatId] ? 'escribiendo…' : chat.about}</p>
        </div>
      </header>
      <MessageList messages={chat.messages} isTyping={Boolean(typing[chatId])} />
      {/* key: cada chat tiene su propio borrador */}
      <MessageForm key={chatId} onSend={(text) => sendMessage(chatId, text)} />
    </section>
  )
}
