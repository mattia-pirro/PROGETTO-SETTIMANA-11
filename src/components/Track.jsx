import { Button } from 'react-bootstrap'
import { Link } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { PlayCircleFill } from 'react-bootstrap-icons'
import FavouriteButton from './FavouriteButton'
import { playQueue, selectCurrentTrackId } from '../redux/playerSlice'
import { fetchGenre } from '../redux/recentSlice'

function MyTrack({ track, queue }) {
  const currentTrackId = useSelector(selectCurrentTrackId)
  const dispatch = useDispatch()

  const handleClick = () => {
    const index = queue.findIndex((item) => item.id === track.id)
    dispatch(playQueue({ queue: queue, index: index }))
    dispatch(fetchGenre(track))
  }

  let titleClass = 'card-name fw-bold text-truncate mt-2 mb-0'
  if (track.id === currentTrackId) {
    titleClass = 'card-name fw-bold text-truncate mt-2 mb-0 text-spotify'
  }

  return (
    <div className="track-card hover-border" role="button" onClick={handleClick}>
      <div className="position-relative">
        <img src={track.album.cover_medium} alt={track.title} className="w-100 rounded" />
        <div className="track-overlay position-absolute top-0 start-0 w-100 h-100 rounded bg-black bg-opacity-50">
          <Button
            variant="link"
            className="position-absolute top-50 start-50 translate-middle p-0 lh-1 text-spotify"
            aria-label={`Riproduci ${track.title}`}
          >
            <PlayCircleFill className="display-5" />
          </Button>
          <FavouriteButton track={track} className="position-absolute top-0 end-0 m-2 fs-5" />
        </div>
      </div>
      <p className={titleClass}>{track.title}</p>
      <Link
        to={`/artista/${track.artist.id}`}
        className="artist-link d-block small text-secondary text-decoration-none text-truncate"
        onClick={(e) => e.stopPropagation()}
      >
        {track.artist.name}
      </Link>
    </div>
  )
}

export default MyTrack
