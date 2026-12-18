import { useEffect } from 'react'
import { Col, Row } from 'react-bootstrap'
import { useSearchParams } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { searchTracks } from '../redux/searchSlice'
import { getAlbums, getArtists } from '../api/helpers'
import MyTrack from '../components/Track'
import MyAlbum from '../components/Album'
import MyArtist from '../components/Artist'
import MySpinner from '../components/Spinner'
import MyAlert from '../components/Alert'
import NotFound from './NotFound'

function Search() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q')
  const { list, isLoading, error } = useSelector((state) => state.search)
  const searchedQuery = useSelector((state) => state.search.query)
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

  if (!isLoading && !error && searchedQuery === query && list.length === 0) {
    return <NotFound />
  }

  const tracks = list.slice(0, 12)
  const albums = getAlbums(list)
  const artists = getArtists(list)

  let content

  if (!query) {
    content = <p className="text-secondary">Scrivi qualcosa nella barra di ricerca.</p>
  } else if (isLoading) {
    content = <MySpinner />
  } else if (error) {
    content = <MyAlert message={error} />
  } else {
    content = (
      <>
        <section className="mb-5">
          <h2 className="h4 fw-bold mb-3">Brani</h2>
          <Row xs={2} md={4} xl={6} className="g-4">
            {tracks.map((track) => (
              <Col key={track.id}>
                <MyTrack track={track} queue={tracks} />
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
        <section style={{ marginBottom: '32px' }}>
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
