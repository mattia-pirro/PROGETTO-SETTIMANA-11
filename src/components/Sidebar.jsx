import { useState } from 'react'
import { Button, Nav } from 'react-bootstrap'
import { Link, NavLink } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { HouseDoorFill, HeartFill, ChevronDown, ChevronUp } from 'react-bootstrap-icons'
import { removeFavourite } from '../redux/favouritesSlice'
import logo from '../assets/spotify-logo.png'

function MySidebar() {
  const [open, setOpen] = useState(false)
  const favourites = useSelector((state) => state.favourites.list)
  const dispatch = useDispatch()

  const lastFavourites = favourites.slice(-12).reverse()

  const toggleOpen = () => {
    setOpen(!open)
  }

  let arrow = <ChevronDown />
  if (open) {
    arrow = <ChevronUp />
  }

  let content = null
  if (open) {
    if (favourites.length === 0) {
      content = <p className="small fst-italic text-secondary mt-2 mb-0">Nessun brano tra i preferiti</p>
    } else {
      content = (
        <ul className="list-unstyled mt-2 mb-0 d-flex flex-column gap-2">
          {lastFavourites.map((track) => (
            <li key={track.id} className="d-flex align-items-center justify-content-between gap-2 small">
              <span className="text-truncate">
                {track.title} - {track.artist.name}
              </span>
              <Button
                variant="link"
                className="p-0 text-spotify"
                aria-label={`Togli ${track.title} dai preferiti`}
                onClick={() => dispatch(removeFavourite(track.id))}
              >
                <HeartFill />
              </Button>
            </li>
          ))}
        </ul>
      )
    }
  }

  return (
    <aside className="bg-black p-4 flex-shrink-0 d-flex flex-column" style={{ width: '240px' }}>
      <Link to="/" className="mb-4">
        <img src={logo} alt="Spotify" className="w-100" />
      </Link>

      <Nav className="flex-column gap-3">
        <Nav.Link as={NavLink} to="/" className="sidebar-link d-flex align-items-center gap-2 p-0 fw-bold">
          <HouseDoorFill className="fs-5" />
          Home
        </Nav.Link>
        <div className="d-flex align-items-center justify-content-between">
          <Nav.Link as={NavLink} to="/preferiti" className="sidebar-link d-flex align-items-center gap-2 p-0 fw-bold">
            <HeartFill className="fs-5" />
            Preferiti
            <span className="badge rounded-pill bg-spotify text-black">{favourites.length}</span>
          </Nav.Link>
          <Button variant="link" className="p-0 text-white" aria-label="Mostra i preferiti" onClick={toggleOpen}>
            {arrow}
          </Button>
        </div>
      </Nav>
      {content}

      <div className="mt-auto d-flex flex-column gap-2 pt-4">
        <Button variant="light" className="rounded-pill fw-bold">
          Sign Up
        </Button>
        <Button variant="outline-light" className="rounded-pill fw-bold">
          Login
        </Button>
        <p className="small text-secondary text-center mt-2 mb-0">Cookie Policy | Privacy</p>
      </div>
    </aside>
  )
}

export default MySidebar
