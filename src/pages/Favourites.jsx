import { useState } from 'react'
import { Button } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { ChevronDown, ChevronUp, PlayCircleFill, Shuffle } from 'react-bootstrap-icons'
import { clearFavourites, selectFavourites, selectFavouritesCount, selectTotalDuration } from '../redux/favouritesSlice'
import { playQueue } from '../redux/playerSlice'
import { fetchGenre } from '../redux/recentSlice'
import { formatTotalDuration } from '../api/helpers'
import MyTrackRow from '../components/TrackRow'

function Favourites() {
  const favourites = useSelector(selectFavourites)
  const count = useSelector(selectFavouritesCount)
  const totalDuration = useSelector(selectTotalDuration)
  const [open, setOpen] = useState(true)
  const dispatch = useDispatch()

  const tracks = favourites.toReversed()

  const toggleOpen = () => {
    setOpen(!open)
  }

  const playFrom = (index) => {
    dispatch(playQueue({ queue: tracks, index: index }))
    dispatch(fetchGenre(tracks[index]))
  }

  const playAll = () => {
    playFrom(0)
  }

  const playRandom = () => {
    playFrom(Math.floor(Math.random() * tracks.length))
  }

  const handleClear = () => {
    dispatch(clearFavourites())
  }

  let arrow = <ChevronDown />
  if (open) {
    arrow = <ChevronUp />
  }

  let buttons = null
  let arrowButton = null
  let content

  if (count === 0) {
    content = <p className="text-secondary">Non hai ancora brani tra i preferiti.</p>
  } else {
    buttons = (
      <div className="d-flex align-items-center gap-3">
        <Button
          variant="link"
          className="play-button p-0 lh-1 text-spotify"
          aria-label="Riproduci tutti"
          onClick={playAll}
        >
          <PlayCircleFill style={{ fontSize: '50px' }} />
        </Button>
        <Button
          variant="link"
          className="player-control p-0 lh-1 text-white"
          aria-label="Riproduci i preferiti in ordine casuale"
          onClick={playRandom}
        >
          <span
            className="shuffle-circle d-flex align-items-center justify-content-center rounded-circle"
            style={{ fontSize: '50px' }}
          >
            <Shuffle style={{ fontSize: '0.45em' }} />
          </span>
        </Button>
        <Button
          variant="outline-light"
          className="rounded-pill fw-bold px-4 d-flex align-items-center"
          style={{ height: '50px' }}
          onClick={handleClear}
        >
          Svuota preferiti
        </Button>
      </div>
    )

    arrowButton = (
      <Button
        variant="link"
        className="sidebar-favourite p-0 lh-1 fs-3"
        aria-label="Mostra i brani preferiti"
        onClick={toggleOpen}
      >
        {arrow}
      </Button>
    )

    let list = null
    if (open) {
      list = (
        <ul className="list-unstyled mb-0">
          {tracks.map((track, index) => (
            <MyTrackRow key={track.id} track={track} number={index + 1} queue={tracks} showCover />
          ))}
        </ul>
      )
    }

    content = <section className="mb-4">{list}</section>
  }

  return (
    <section>
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-4 mb-3">
        <div>
          <div className="d-flex align-items-center gap-3 mb-2">
            <h1 className="display-5 fw-bold m-0">Preferiti</h1>
            {arrowButton}
          </div>
          <p className="text-secondary mb-0">
            {count} brani · {formatTotalDuration(totalDuration)}
          </p>
        </div>
        {buttons}
      </div>
      {content}
    </section>
  )
}

export default Favourites
