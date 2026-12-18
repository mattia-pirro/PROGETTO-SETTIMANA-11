import { useEffect } from 'react'
import { Col, Row } from 'react-bootstrap'
import { useSearchParams } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { searchTracks } from '../redux/searchSlice'
import MyTrack from '../components/Track'
import MyAlbum from '../components/Album'
import MyArtist from '../components/Artist'
import MySpinner from '../components/Spinner'
import MyAlert from '../components/Alert'

function Search() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q')
  const { list, isLoading, error } = useSelector((state) => state.search)
  const dispatch = useDispatch()

  useEffect(() => {
    if (!query) {
      return
    }
    const promise = dispatch(searchTracks(query))

    const abortSearch = () => {
      promise.abort()
    }

    return abortSearch
  }, [query, dispatch])

  const tracks = list.slice(0, 12)
  const albums = []
  const artists = []
  list.forEach((track) => {
    if (albums.length < 12 && !albums.find((album) => album.id === track.album.id)) {
      albums.push({ ...track.album, artist: track.artist })
    }
    if (artists.length < 12 && !artists.find((artist) => artist.id === track.artist.id)) {
      artists.push(track.artist)
    }
  })

  let content

  if (!query) {
    content = <p className="text-secondary">Scrivi qualcosa nella barra di ricerca.</p>
  } else if (isLoading) {
    content = <MySpinner />
  } else if (error) {
    content = <MyAlert message={error} />
  } else if (list.length === 0) {
    content = <p className="text-secondary">Nessun risultato per questa ricerca.</p>
  } else {
    content = (
      <>
        <section className="mb-5">
          <h2 className="h4 fw-bold mb-3">Brani</h2>
          <Row xs={2} md={4} xl={6} className="g-4">
            {tracks.map((track) => (
              <Col key={track.id}>
                <MyTrack track={track} />
              </Col>
            ))}
          </Row>
        </section>
        <section className="mb-5">
          <h2 className="h4 fw-bold mb-3">Album</h2>
          <Row xs={2} md={4} xl={6} className="g-4">
            {albums.map((album) => (
              <Col key={album.id}>
                <MyAlbum album={album} />
              </Col>
            ))}
          </Row>
        </section>
        <section>
          <h2 className="h4 fw-bold mb-3">Artisti</h2>
          <Row xs={2} md={4} xl={6} className="g-4">
            {artists.map((artist) => (
              <Col key={artist.id}>
                <MyArtist artist={artist} />
              </Col>
            ))}
          </Row>
        </section>
      </>
    )
  }

  let title = 'Cerca'
  if (query) {
    title = `Risultati per “${query}”`
  }

  return (
    <>
      <h1 className="fw-bold mb-4">{title}</h1>
      {content}
    </>
  )
}

export default Search
