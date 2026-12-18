import { Route, Routes } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'
import Search from './pages/Search'
import Favourites from './pages/Favourites'
import AlbumDetails from './pages/AlbumDetails'
import ArtistDetails from './pages/ArtistDetails'
import NotFound from './pages/NotFound'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/preferiti" element={<Favourites />} />
        <Route path="/album/:id" element={<AlbumDetails />} />
        <Route path="/artista/:id" element={<ArtistDetails />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
