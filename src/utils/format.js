export const createId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`

export function formatTime(timestamp) {
  const date = new Date(timestamp)
  const isToday = date.toDateString() === new Date().toDateString()
  return isToday
    ? date.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })
    : date.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit' })
}

// Permite buscar "martin" y encontrar "Martín"
export const normalize = (text) =>
  text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim()
