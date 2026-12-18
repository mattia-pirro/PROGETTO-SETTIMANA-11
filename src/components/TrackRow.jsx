import { Link } from 'react-router'
import { useDispatch } from 'react-redux'
import FavouriteButton from './FavouriteButton'
import { playQueue } from '../redux/playerSlice'
import { fetchGenre } from '../redux/recentSlice'
import { formatDuration } from '../api/helpers'

function MyTrackRow({ track, number, queue }) {
  const dispatch = useDispatch()

  const handleClick = () => {
    const index = queue.findIndex((item) => item.id === track.id)
    dispatch(playQueue({ queue: queue, index: index }))
    dispatch(fetchGenre(track))
  }

  return (
    <li className="track-row d-flex align-items-center gap-3 px-3 py-1 rounded small" role="button" onClick={handleClick}>
      <span className="text-secondary text-end" style={{ width: '24px' }}>
        {number}
      </span>
      <div className="flex-grow-1" style={{ minWidth: 0 }}>
        <p className="card-name fw-bold text-truncate mb-0">{track.title}</p>
        <Link
          to={`/artista/${track.artist.id}`}
          className="artist-link small text-secondary text-decoration-none"
          onClick={(e) => e.stopPropagation()}
        >
          {track.artist.name}
        </Link>
      </div>
      <span className="small text-secondary">{formatDuration(track.duration)}</span>
      <FavouriteButton track={track} />
    </li>
  )
}

export default MyTrackRow
