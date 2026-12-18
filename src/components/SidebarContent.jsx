import { useState } from 'react'
import { Button, Nav, OverlayTrigger, Tooltip } from 'react-bootstrap'
import { Link, NavLink } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { HouseDoorFill, HeartFill, ChevronDown, ChevronUp } from 'react-bootstrap-icons'
import { removeFavourite } from '../redux/favouritesSlice'
import { playQueue, selectCurrentTrackId } from '../redux/playerSlice'
import { fetchGenre } from '../redux/recentSlice'
import logo from '../assets/spotify-logo.png'

function MySidebarContent({ onNavigate }) {
  const [open, setOpen] = useState(false)
  const favourites = useSelector((state) => state.favourites.list)
  const currentTrackId = useSelector(selectCurrentTrackId)
  const dispatch = useDispatch()

  const lastFavourites = favourites.slice(-12).reverse()

  const playTrack = (track) => {
    const index = lastFavourites.findIndex((item) => item.id === track.id)
    dispatch(playQueue({ queue: lastFavourites, index: index }))
    dispatch(fetchGenre(track))
  }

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
          {lastFavourites.map((track) => {
            let itemClass = 'sidebar-favourite d-flex align-items-center justify-content-between gap-2 small'
            if (track.id === currentTrackId) {
              itemClass = 'sidebar-favourite d-flex align-items-center justify-content-between gap-2 small text-spotify'
            }
            return (
              <OverlayTrigger
                key={track.id}
                placement="right"
                overlay={
                  <Tooltip id={`tooltip-${track.id}`} className="sidebar-tooltip">
                    {track.title} · {track.artist.name}
                  </Tooltip>
                }
              >
                <li className={itemClass}>
                  <span className="text-truncate" role="button" onClick={() => playTrack(track)}>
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
              </OverlayTrigger>
            )
          })}
        </ul>
      )
    }
  }

  return (
    <>
      <Link to="/" className="text-center" style={{ marginBottom: '20px' }} onClick={onNavigate}>
        <img src={logo} alt="Spotify" style={{ width: '160px' }} />
      </Link>

      <Nav className="flex-column gap-3">
        <Nav.Link
          as={NavLink}
          to="/"
          onClick={onNavigate}
          className="sidebar-link d-flex align-items-center gap-2 p-0 fw-bold small"
        >
          <HouseDoorFill className="fs-6" />
          Home
        </Nav.Link>
        <div className="d-flex align-items-center justify-content-between">
          <Nav.Link
            as={NavLink}
            to="/preferiti"
            onClick={onNavigate}
            className="sidebar-link d-flex align-items-center gap-2 p-0 fw-bold small"
          >
            <HeartFill className="fs-6" />
            Preferiti
            <span className="badge rounded-pill bg-spotify text-black">{favourites.length}</span>
          </Nav.Link>
          <Button variant="link" className="sidebar-favourite p-0" aria-label="Mostra i preferiti" onClick={toggleOpen}>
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
    </>
  )
}

export default MySidebarContent
