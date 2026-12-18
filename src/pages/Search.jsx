import { useEffect } from 'react'
import { Col, Row } from 'react-bootstrap'
import { useSearchParams } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { searchTracks } from '../redux/searchSlice'
import MyTrack from '../components/Track'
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
      <section>
        <h2 className="h4 fw-bold mb-3">Brani</h2>
        <Row xs={2} md={4} xl={6} className="g-4">
          {list.map((track) => (
            <Col key={track.id}>
              <MyTrack track={track} />
            </Col>
          ))}
        </Row>
      </section>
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
