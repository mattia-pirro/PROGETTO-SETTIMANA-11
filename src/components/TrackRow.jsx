import { Link } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import FavouriteButton from './FavouriteButton'
import { playQueue, selectCurrentTrackId } from '../redux/playerSlice'
import { fetchGenre } from '../redux/recentSlice'
import { formatDuration } from '../api/helpers'

function MyTrackRow({ track, number, queue, showCover }) {
  const currentTrackId = useSelector(selectCurrentTrackId)
  const dispatch = useDispatch()

  const handleClick = () => {
    const index = queue.findIndex((item) => item.id === track.id)
    dispatch(playQueue({ queue: queue, index: index }))
    dispatch(fetchGenre(track))
  }

  let titleClass = 'card-name fw-bold text-truncate mb-0'
  if (track.id === currentTrackId) {
    titleClass = 'card-name fw-bold text-truncate mb-0 text-spotify'
  }

  let cover = null
  let rowClass = 'track-row d-flex align-items-center gap-3 px-3 py-1 rounded small'
  if (showCover) {
    cover = (
      <img
        src={track.album.cover_small}
        alt={track.title}
        className="rounded flex-shrink-0"
        style={{ width: '48px', height: '48px' }}
      />
    )
    rowClass = 'track-row d-flex align-items-center gap-3 px-3 py-2 rounded'
  }

  return (
    <li className={rowClass} role="button" onClick={handleClick}>
      <span className="text-secondary text-end flex-shrink-0" style={{ width: '24px' }}>
        {number}
      </span>
      {cover}
      <div className="flex-grow-1" style={{ minWidth: 0 }}>
        <p className={titleClass}>{track.title}</p>
        <Link
          to={`/artista/${track.artist.id}`}
          className="artist-link d-block small text-secondary text-decoration-none text-truncate"
          onClick={(e) => e.stopPropagation()}
        >
          {track.artist.name}
        </Link>
      </div>
      <span className="small text-secondary text-end flex-shrink-0" style={{ width: '40px' }}>
        {formatDuration(track.duration)}
      </span>
      <FavouriteButton track={track} className="flex-shrink-0" />
    </li>
  )
}

export default MyTrackRow
