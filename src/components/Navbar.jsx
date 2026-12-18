import { useState } from 'react'
import { Button } from 'react-bootstrap'
import { useNavigate } from 'react-router'
import { ChevronLeft, ChevronRight } from 'react-bootstrap-icons'
import SearchBar from './SearchBar'

function MyNavbar() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim() === '') {
      return
    }
    navigate(`/search?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <header className="sticky-top d-flex align-items-center gap-3 px-4 py-3" style={{ backgroundColor: '#181818' }}>
      <div className="d-flex gap-3" style={{ flex: 1 }}>
        <Button variant="dark" className="rounded-circle p-2 lh-1" aria-label="Indietro" onClick={() => navigate(-1)}>
          <ChevronLeft />
        </Button>
        <Button variant="dark" className="rounded-circle p-2 lh-1" aria-label="Avanti" onClick={() => navigate(1)}>
          <ChevronRight />
        </Button>
      </div>
      <SearchBar query={query} setQuery={setQuery} handleSubmit={handleSubmit} />
      <div style={{ flex: 1 }}></div>
    </header>
  )
}

export default MyNavbar
