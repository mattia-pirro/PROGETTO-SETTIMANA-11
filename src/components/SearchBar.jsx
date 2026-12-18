import { Form } from 'react-bootstrap'

function SearchBar({ query, setQuery, handleSubmit }) {
  return (
    <Form onSubmit={handleSubmit} className="w-100" style={{ maxWidth: '500px' }}>
      <Form.Control
        type="search"
        placeholder="Cosa vuoi ascoltare?"
        aria-label="Cerca un brano, un album o un artista"
        className="search-input rounded-pill px-4 py-2"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
    </Form>
  )
}

export default SearchBar
