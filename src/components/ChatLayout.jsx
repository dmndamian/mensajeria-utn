import { Outlet, useLocation } from 'react-router'
import Sidebar from './Sidebar.jsx'

// En celular se ve un panel por vez; desde 768px, los dos juntos.
export default function ChatLayout() {
  const { pathname } = useLocation()
  const showPanel = pathname.replace(/\/$/, '') !== '/chats'

  return (
    <div className={`layout ${showPanel ? 'layout--panel' : ''}`}>
      <Sidebar />
      <main className="panel">
        <Outlet />
      </main>
    </div>
  )
}
