import { Link, useNavigate } from 'react-router'

function MyAlbum({ album }) {
  const navigate = useNavigate()

  const handleClick = () => {
    navigate(`/album/${album.id}`)
  }

  return (
    <div className="hover-border" role="button" onClick={handleClick}>
      <img src={album.cover_medium} alt={album.title} className="w-100 rounded" />
      <p className="card-name fw-bold text-truncate mt-2 mb-0">{album.title}</p>
      <Link
        to={`/artista/${album.artist.id}`}
        className="artist-link d-block small text-secondary text-decoration-none text-truncate"
        onClick={(e) => e.stopPropagation()}
      >
        {album.artist.name}
      </Link>
    </div>
  )
}

export default MyAlbum
