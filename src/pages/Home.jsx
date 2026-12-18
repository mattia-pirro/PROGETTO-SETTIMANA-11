import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchGenres } from '../redux/homeSlice'
import { getAlbums, getArtists, getTopGenres } from '../api/helpers'
import CarouselRow from '../components/CarouselRow'
import MySpinner from '../components/Spinner'
import MyAlert from '../components/Alert'

function Home() {
  const recent = useSelector((state) => state.recent.list)
  const favourites = useSelector((state) => state.favourites.list)
  const { genres, isLoading, error } = useSelector((state) => state.home)
  const dispatch = useDispatch()

  const topGenres = getTopGenres(recent).join(',')
  const loadedGenres = genres.map((genre) => genre.name).join(',')

  useEffect(() => {
    if (loadedGenres === topGenres) {
      return
    }
    dispatch(fetchGenres(topGenres.split(',')))
  }, [topGenres, loadedGenres, dispatch])

  let recentRow = null
  if (recent.length > 0) {
    recentRow = <CarouselRow title="Ascoltati di recente" items={recent} type="track" />
  }

  let favouritesRow = null
  if (favourites.length > 0) {
    const lastFavourites = favourites.slice(-12).reverse()
    favouritesRow = <CarouselRow title="I tuoi preferiti" items={lastFavourites} type="track" />
  }

  let content
  if (isLoading && genres.length === 0) {
    content = <MySpinner />
  } else if (error && genres.length === 0) {
    content = <MyAlert message={error} />
  } else {
    content = (
      <>
        {genres.map((genre) => (
          <CarouselRow key={`tracks-${genre.name}`} title={`Brani ${genre.name}`} items={genre.tracks.slice(0, 12)} type="track" />
        ))}
        {genres.map((genre) => (
          <CarouselRow key={`albums-${genre.name}`} title={`Album ${genre.name}`} items={getAlbums(genre.tracks)} type="album" />
        ))}
        {genres.map((genre) => (
          <CarouselRow key={`artists-${genre.name}`} title={`Artisti ${genre.name}`} items={getArtists(genre.tracks)} type="artist" />
        ))}
      </>
    )
  }

  return (
    <>
      {recentRow}
      {favouritesRow}
      {content}
    </>
  )
}

export default Home
