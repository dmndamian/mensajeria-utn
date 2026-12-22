import { Navigate, Route, Routes } from 'react-router'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import ChatLayout from './components/ChatLayout.jsx'
import LoginPage from './pages/LoginPage.jsx'
import WelcomePage from './pages/WelcomePage.jsx'
import ChatPage from './pages/ChatPage.jsx'
import NewContactPage from './pages/NewContactPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<ChatLayout />}>
          <Route path="/chats" element={<WelcomePage />} />
          <Route path="/chats/nuevo" element={<NewContactPage />} />
          <Route path="/chats/:chatId" element={<ChatPage />} />
        </Route>
      </Route>
      <Route path="/" element={<Navigate to="/chats" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
