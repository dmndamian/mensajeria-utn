export default function Avatar({ name }) {
  const initials = name.split(' ').filter(Boolean).slice(0, 2).map((word) => word[0]).join('')
  return <span className="avatar" aria-hidden="true">{initials.toUpperCase()}</span>
}
