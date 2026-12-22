export default function SearchBar({ query, onlyUnread, onQueryChange, onFilterChange }) {
  return (
    <form className="search" role="search" onSubmit={(event) => event.preventDefault()}>
      <label className="sr-only" htmlFor="search">Buscar chats</label>
      <input
        id="search"
        type="search"
        placeholder="Buscar un chat"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
      />
      <div className="search__filters">
        <button type="button" className="chip" aria-pressed={!onlyUnread} onClick={() => onFilterChange(false)}>
          Todos
        </button>
        <button type="button" className="chip" aria-pressed={onlyUnread} onClick={() => onFilterChange(true)}>
          No leídos
        </button>
      </div>
    </form>
  )
}
