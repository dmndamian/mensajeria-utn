import { createContext, useCallback, useContext, useEffect, useReducer, useRef, useState } from 'react'
import { autoReplies, initialChats } from '../data/initialChats.js'
import { createId } from '../utils/format.js'
import { load, save } from '../utils/storage.js'

const ChatContext = createContext(null)

function chatReducer(chats, action) {
  switch (action.type) {
    case 'ADD_MESSAGE':
      return chats.map((chat) =>
        chat.id === action.chatId
          ? {
              ...chat,
              messages: [...chat.messages, action.message],
              unread: action.message.fromMe ? 0 : chat.unread + 1,
            }
          : chat,
      )
    case 'MARK_READ':
      return chats.map((chat) => (chat.id === action.chatId ? { ...chat, unread: 0 } : chat))
    case 'ADD_CHAT':
      return [action.chat, ...chats]
    default:
      return chats
  }
}

export function ChatProvider({ children }) {
  const [chats, dispatch] = useReducer(chatReducer, null, () => load('msg-chats', initialChats))
  const [typing, setTyping] = useState({}) // { [chatId]: true }
  const timers = useRef({})

  useEffect(() => save('msg-chats', chats), [chats])
  useEffect(() => () => Object.values(timers.current).forEach(clearTimeout), [])

  const sendMessage = useCallback((chatId, text) => {
    dispatch({ type: 'ADD_MESSAGE', chatId, message: { id: createId(), fromMe: true, text, time: Date.now() } })

    // Respuesta simulada: reemplaza al servidor
    clearTimeout(timers.current[chatId])
    setTyping((prev) => ({ ...prev, [chatId]: true }))
    timers.current[chatId] = setTimeout(() => {
      const reply = autoReplies[Math.floor(Math.random() * autoReplies.length)]
      dispatch({ type: 'ADD_MESSAGE', chatId, message: { id: createId(), fromMe: false, text: reply, time: Date.now() } })
      setTyping((prev) => ({ ...prev, [chatId]: false }))
    }, 1500)
  }, [])

  const markRead = useCallback((chatId) => dispatch({ type: 'MARK_READ', chatId }), [])

  const addChat = useCallback((name, about) => {
    const id = createId()
    dispatch({ type: 'ADD_CHAT', chat: { id, name, about, unread: 0, messages: [] } })
    return id
  }, [])

  return (
    <ChatContext.Provider value={{ chats, typing, sendMessage, markRead, addChat }}>
      {children}
    </ChatContext.Provider>
  )
}

export const useChats = () => useContext(ChatContext)
