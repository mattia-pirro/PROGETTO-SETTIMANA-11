import { Button } from 'react-bootstrap'
import { Link, useParams } from 'react-router'
import { useDispatch } from 'react-redux'
import { PlayCircleFill } from 'react-bootstrap-icons'
import { useGetAlbumQuery } from '../redux/queryApi'
import { playQueue } from '../redux/playerSlice'
import { fetchGenre } from '../redux/recentSlice'
import { formatTotalDuration } from '../api/helpers'
import MyTrackRow from '../components/TrackRow'
import MySpinner from '../components/Spinner'
import MyAlert from '../components/Alert'

function AlbumDetails() {
  const { id } = useParams()
  const { data: album, isLoading, error } = useGetAlbumQuery(id)
  const dispatch = useDispatch()

  let content

  if (isLoading) {
    content = <MySpinner />
  } else if (error) {
    content = <MyAlert message="Errore nel caricamento dell'album" />
  } else {
    const tracks = album.tracks.data
    const year = album.release_date.slice(0, 4)

    const playAll = () => {
      dispatch(playQueue({ queue: tracks, index: 0 }))
      dispatch(fetchGenre(tracks[0]))
    }

    content = (
      <>
        <div className="d-flex flex-column flex-md-row align-items-md-center gap-4 mb-4">
          <img src={album.cover_medium} alt={album.title} className="rounded" style={{ width: '200px', height: '200px' }} />
          <div style={{ minWidth: 0 }}>
            <span className="badge rounded-pill bg-spotify text-black mb-2">Album</span>
            <h1 className="display-5 fw-bold">{album.title}</h1>
            <p className="mb-3">
              <Link to={`/artista/${album.artist.id}`} className="artist-link fw-bold text-white text-decoration-none">
                {album.artist.name}
              </Link>
              <span className="text-secondary">
                {' '}
                · {year} · {album.nb_tracks} brani · {formatTotalDuration(album.duration)}
              </span>
            </p>
            <Button variant="link" className="play-button p-0 lh-1 text-spotify" aria-label={`Riproduci ${album.title}`} onClick={playAll}>
              <PlayCircleFill className="display-4" />
            </Button>
          </div>
        </div>
        <ul className="list-unstyled mb-4">
          {tracks.map((track, index) => (
            <MyTrackRow key={track.id} track={track} number={index + 1} queue={tracks} />
          ))}
        </ul>
      </>
    )
  }

  return <section>{content}</section>
}

export default AlbumDetails
