import { useEffect, useState } from 'react'
import { Button, Offcanvas } from 'react-bootstrap'
import { useLocation, useNavigate, useSearchParams } from 'react-router'
import { ChevronLeft, ChevronRight, List, XLg } from 'react-bootstrap-icons'
import SearchBar from './SearchBar'
import MySidebarContent from './SidebarContent'

function MyNavbar() {
  const [query, setQuery] = useState('')
  const [showMenu, setShowMenu] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const searchedText = searchParams.get('q')

  useEffect(() => {
    if (location.pathname === '/search' && searchedText) {
      setQuery(searchedText)
    } else {
      setQuery('')
    }
  }, [location.pathname, searchedText])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim() === '') {
      navigate('/')
      return
    }
    navigate(`/search?q=${encodeURIComponent(query.trim())}`)
  }

  const openMenu = () => {
    setShowMenu(true)
  }

  const closeMenu = () => {
    setShowMenu(false)
  }

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 936) {
        setShowMenu(false)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <header className="main-navbar sticky-top d-flex align-items-center gap-3 px-4 py-3" style={{ backgroundColor: '#181818' }}>
      <div className="navbar-buttons d-flex flex-shrink-0 gap-3">
        <Button variant="dark" className="menu-button rounded-circle p-2 lh-1" aria-label="Apri il menu" onClick={openMenu}>
          <List />
        </Button>
        <Button variant="dark" className="rounded-circle p-2 lh-1" aria-label="Indietro" onClick={() => navigate(-1)}>
          <ChevronLeft />
        </Button>
        <Button variant="dark" className="rounded-circle p-2 lh-1" aria-label="Avanti" onClick={() => navigate(1)}>
          <ChevronRight />
        </Button>
      </div>
      <SearchBar query={query} setQuery={setQuery} handleSubmit={handleSubmit} />

      <Offcanvas show={showMenu} onHide={closeMenu} className="bg-black text-white" style={{ width: '240px' }}>
        <Offcanvas.Header className="justify-content-end pb-0">
          <Button variant="link" className="sidebar-favourite p-0" aria-label="Chiudi il menu" onClick={closeMenu}>
            <XLg size={13} />
          </Button>
        </Offcanvas.Header>
        <Offcanvas.Body className="d-flex flex-column pt-0">
          <MySidebarContent onNavigate={closeMenu} />
        </Offcanvas.Body>
      </Offcanvas>
    </header>
  )
}

export default MyNavbar
