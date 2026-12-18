import { Button } from 'react-bootstrap'
import { Link } from 'react-router'
import { PlayCircleFill } from 'react-bootstrap-icons'
import FavouriteButton from './FavouriteButton'

function MyTrack({ track }) {
  return (
    <div className="track-card" role="button">
      <div className="position-relative">
        <img src={track.album.cover_medium} alt={track.title} className="w-100 rounded" />
        <Button
          variant="link"
          className="track-play position-absolute top-50 start-50 translate-middle p-0 lh-1 text-spotify"
          aria-label={`Riproduci ${track.title}`}
        >
          <PlayCircleFill className="display-5" />
        </Button>
        <FavouriteButton
          track={track}
          className="position-absolute top-0 end-0 m-2 p-2 rounded-circle bg-dark bg-opacity-50"
        />
      </div>
      <p className="fw-bold text-truncate mt-2 mb-0">{track.title}</p>
      <Link
        to={`/artista/${track.artist.id}`}
        className="small text-secondary text-decoration-none"
        onClick={(e) => e.stopPropagation()}
      >
        {track.artist.name}
      </Link>
    </div>
  )
}

export default MyTrack
