import { useEffect, useState } from 'react'
import { Button, Col, Row } from 'react-bootstrap'
import { useSearchParams } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { fetchAlbumDurations, searchTracks } from '../redux/searchSlice'
import { getAlbums, getArtists, sortAlbums, sortArtists, sortTracks } from '../api/helpers'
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
  const albumDurations = useSelector((state) => state.search.albumDurations)
  const [sort, setSort] = useState('relevance')
  const dispatch = useDispatch()

  useEffect(() => {
    setSort('relevance')
  }, [query])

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

  const albumIds = getAlbums(list)
    .map((album) => album.id)
    .filter((id) => albumDurations[id] === undefined)
    .join(',')

  const handleSort = (value) => {
    setSort(value)
    if (value === 'duration' && albumIds !== '') {
      dispatch(fetchAlbumDurations(albumIds.split(',')))
    }
  }

  if (!isLoading && !error && searchedQuery === query && list.length === 0) {
    return <NotFound />
  }

  const tracks = sortTracks(list.slice(0, 12), sort)
  const albums = sortAlbums(getAlbums(list), sort, albumDurations)
  const artists = sortArtists(getArtists(list), sort)

  const sortOptions = [
    { value: 'relevance', label: 'Rilevanza' },
    { value: 'title', label: 'Titolo' },
    { value: 'duration', label: 'Durata' },
  ]

  let content
  let sortButtons = null

  if (!query) {
    content = <p className="text-secondary">Scrivi qualcosa nella barra di ricerca.</p>
  } else if (isLoading) {
    content = <MySpinner />
  } else if (error) {
    content = <MyAlert message={error} />
  } else {
    sortButtons = (
      <div className="d-flex gap-2">
        {sortOptions.map((option) => {
          let className = 'rounded-pill fw-bold px-3'
          let variant = 'dark'
          if (option.value === sort) {
            className = 'rounded-pill fw-bold px-3 bg-spotify text-black border-0'
            variant = 'success'
          }
          return (
            <Button
              key={option.value}
              size="sm"
              variant={variant}
              className={className}
              onClick={() => handleSort(option.value)}
            >
              {option.label}
            </Button>
          )
        })}
      </div>
    )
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
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
        <h1 className="fw-bold m-0">{title}</h1>
        {sortButtons}
      </div>
      {content}
    </>
  )
}

export default Search
