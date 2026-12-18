import { useEffect, useState } from 'react'
import { Button } from 'react-bootstrap'
import { useParams } from 'react-router'
import { useDispatch } from 'react-redux'
import { ChevronDown, ChevronUp, PlayCircleFill, Shuffle } from 'react-bootstrap-icons'
import {
  useGetArtistAlbumsQuery,
  useGetArtistBioQuery,
  useGetArtistQuery,
  useGetArtistTopQuery,
} from '../redux/queryApi'
import { playQueue } from '../redux/playerSlice'
import { fetchGenre } from '../redux/recentSlice'
import MyTrackRow from '../components/TrackRow'
import CarouselRow from '../components/CarouselRow'
import MySpinner from '../components/Spinner'
import MyAlert from '../components/Alert'

function ArtistDetails() {
  const { id } = useParams()
  const { data: artist, isLoading, error } = useGetArtistQuery(id)
  const { data: top } = useGetArtistTopQuery(id)
  const { data: artistAlbums } = useGetArtistAlbumsQuery(id)
  let artistName = ''
  if (artist) {
    artistName = artist.name
  }
  const { data: bio } = useGetArtistBioQuery(artistName, { skip: artistName === '' })
  const [bioOpen, setBioOpen] = useState(false)
  const dispatch = useDispatch()

  useEffect(() => {
    setBioOpen(false)
  }, [id])

  const toggleBio = () => {
    setBioOpen(!bioOpen)
  }

  let arrow = <ChevronDown />
  if (bioOpen) {
    arrow = <ChevronUp />
  }

  let content

  if (isLoading) {
    content = <MySpinner />
  } else if (error) {
    content = <MyAlert message="Errore nel caricamento dell'artista" />
  } else {
    let tracks = []
    if (top) {
      tracks = top.data
    }

    let info = null
    if (bio && bio.artists) {
      info = bio.artists[0]
    }

    let genre = null
    if (info && info.strGenre) {
      genre = <span>{info.strGenre} · </span>
    }

    let biography = <p className="text-secondary mb-0">Biografia non disponibile.</p>
    if (info && info.strBiographyIT) {
      biography = <p className="bio-text mb-0">{info.strBiographyIT}</p>
    } else if (info && info.strBiography) {
      biography = <p className="bio-text mb-0">{info.strBiography}</p>
    }

    let albums = []
    if (artistAlbums) {
      albums = artistAlbums.data
        .toSorted((a, b) => b.fans - a.fans)
        .slice(0, 12)
        .map((album) => ({ ...album, artist: { id: artist.id, name: artist.name } }))
    }

    let albumsRow = null
    if (albums.length > 0) {
      albumsRow = <CarouselRow key={id} title="Album consigliati" items={albums} type="album" />
    }

    let bioText = null
    if (bioOpen) {
      bioText = biography
    }

    const playFrom = (index) => {
      if (tracks.length === 0) {
        return
      }
      dispatch(playQueue({ queue: tracks, index: index }))
      dispatch(fetchGenre(tracks[index]))
    }

    const playAll = () => {
      playFrom(0)
    }

    const playRandom = () => {
      playFrom(Math.floor(Math.random() * tracks.length))
    }

    content = (
      <>
        <div className="d-flex flex-column flex-md-row align-items-md-center gap-4 mb-4">
          <img
            src={artist.picture_medium}
            alt={artist.name}
            className="rounded-circle"
            style={{ width: '200px', height: '200px' }}
          />
          <div style={{ minWidth: 0 }}>
            <span className="badge rounded-pill bg-spotify text-black mb-2">Artista</span>
            <h1 className="detail-title display-5 fw-bold">{artist.name}</h1>
            <p className="text-secondary mb-3">
              {genre}
              {artist.nb_fan.toLocaleString('it-IT')} ascoltatori
            </p>
            <div className="d-flex align-items-center gap-4">
              <Button
                variant="link"
                className="play-button p-0 lh-1 text-spotify"
                aria-label={`Riproduci ${artist.name}`}
                onClick={playAll}
              >
                <PlayCircleFill className="display-4" />
              </Button>
              <Button
                variant="link"
                className="player-control p-0 lh-1 text-white"
                aria-label={`Riproduci ${artist.name} in ordine casuale`}
                onClick={playRandom}
              >
                <span className="shuffle-circle display-4 d-flex align-items-center justify-content-center rounded-circle">
                  <Shuffle style={{ fontSize: '0.45em' }} />
                </span>
              </Button>
            </div>
          </div>
        </div>
        <section className="mb-4">
          <h2 className="h4 fw-bold mb-3">Brani popolari</h2>
          <ul className="list-unstyled mb-0">
            {tracks.map((track, index) => (
              <MyTrackRow key={track.id} track={track} number={index + 1} queue={tracks} />
            ))}
          </ul>
        </section>
        {albumsRow}
        <section style={{ marginBottom: '32px' }}>
          <div className="d-flex align-items-center gap-2 mb-2">
            <h2 className="h4 fw-bold m-0">Scopri di più</h2>
            <Button
              variant="link"
              className="sidebar-favourite p-0 lh-1"
              aria-label="Mostra la biografia"
              onClick={toggleBio}
            >
              {arrow}
            </Button>
          </div>
          {bioText}
        </section>
      </>
    )
  }

  return <section>{content}</section>
}

export default ArtistDetails
