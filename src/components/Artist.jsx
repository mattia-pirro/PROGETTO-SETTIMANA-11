import { Link } from 'react-router'

function MyArtist({ artist }) {
  return (
    <Link to={`/artista/${artist.id}`} className="hover-border d-block text-white text-decoration-none text-center">
      <img src={artist.picture_medium} alt={artist.name} className="w-100 rounded-circle" />
      <p className="artist-link fw-bold text-truncate mt-2 mb-0">{artist.name}</p>
    </Link>
  )
}

export default MyArtist
