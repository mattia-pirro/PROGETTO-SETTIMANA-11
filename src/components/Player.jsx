import { useEffect, useRef, useState } from 'react'
import { Button, Form, OverlayTrigger, Popover } from 'react-bootstrap'
import { Link } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import {
  PauseCircleFill,
  PlayCircleFill,
  Repeat,
  Repeat1,
  Shuffle,
  SkipEndFill,
  SkipStartFill,
  VolumeMuteFill,
  VolumeUpFill,
} from 'react-bootstrap-icons'
import { playQueue, setPlaying, setVolume, toggleRepeat, toggleShuffle } from '../redux/playerSlice'
import { fetchGenre } from '../redux/recentSlice'
import { DEEZER_URL, checkData } from '../api/config'
import { formatDuration, isPreviewExpired } from '../api/helpers'

function MyPlayer() {
  const { queue, index, isPlaying, playCount, repeat, shuffle, volume } = useSelector((state) => state.player)
  const dispatch = useDispatch()
  const audioRef = useRef(null)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [lastVolume, setLastVolume] = useState(50)
  const [ready, setReady] = useState(false)
  const retriedRef = useRef(false)
  const skippedRef = useRef(0)
  const loadIdRef = useRef(0)
  const isPlayingRef = useRef(isPlaying)
  const [notice, setNotice] = useState('')
  const [volumeOpen, setVolumeOpen] = useState(false)

  let track = null
  let trackId = null
  if (queue.length > 0) {
    track = queue[index]
    trackId = track.id
  }

  const getFreshPreview = async (id) => {
    try {
      const response = await fetch(`${DEEZER_URL}/track/${id}`)
      const data = await checkData(response)
      return data.preview
    } catch {
      return ''
    }
  }

  const stopAudio = () => {
    const audio = audioRef.current
    audio.pause()
    audio.removeAttribute('src')
    audio.load()
  }

  useEffect(() => {
    isPlayingRef.current = isPlaying
  }, [isPlaying])

  useEffect(() => {
    if (!track) {
      return
    }
    loadIdRef.current = loadIdRef.current + 1
    const loadId = loadIdRef.current
    retriedRef.current = false
    setReady(false)
    setCurrentTime(0)
    setDuration(0)
    stopAudio()

    const loadTrack = async () => {
      let url = track.preview
      if (!url || isPreviewExpired(url)) {
        url = await getFreshPreview(track.id)
      }
      if (loadId !== loadIdRef.current) {
        return
      }
      if (!url) {
        skipUnavailable()
        return
      }
      audioRef.current.src = url
      setReady(true)
      if (isPlayingRef.current) {
        audioRef.current.play().catch(() => {})
      }
    }

    loadTrack()
  }, [trackId, playCount])

  useEffect(() => {
    if (!isPlaying) {
      audioRef.current.pause()
      return
    }
    if (ready) {
      audioRef.current.play().catch(() => {})
    }
  }, [isPlaying, ready])

  const handleError = async () => {
    if (!track || !audioRef.current.getAttribute('src')) {
      return
    }
    if (retriedRef.current) {
      skipUnavailable()
      return
    }
    retriedRef.current = true
    const loadId = loadIdRef.current
    const url = await getFreshPreview(track.id)
    if (loadId !== loadIdRef.current) {
      return
    }
    if (url) {
      audioRef.current.src = url
      if (isPlayingRef.current) {
        audioRef.current.play().catch(() => {})
      }
    } else {
      skipUnavailable()
    }
  }

  const stopPlayer = () => {
    skippedRef.current = 0
    dispatch(setPlaying(false))
  }

  const skipUnavailable = () => {
    setNotice('Anteprima non disponibile')
    setTimeout(() => setNotice(''), 3000)
    skippedRef.current = skippedRef.current + 1
    if (skippedRef.current >= queue.length) {
      stopPlayer()
      return
    }
    if (shuffle && queue.length > 1) {
      playIndex(getRandomIndex())
    } else if (index + 1 < queue.length) {
      playIndex(index + 1)
    } else if (repeat === 'all') {
      playIndex(0)
    } else {
      stopPlayer()
    }
  }

  useEffect(() => {
    audioRef.current.volume = volume / 100
  }, [volume])

  const playIndex = (newIndex) => {
    dispatch(playQueue({ queue: queue, index: newIndex }))
    dispatch(fetchGenre(queue[newIndex]))
  }

  const restart = () => {
    audioRef.current.currentTime = 0
    dispatch(setPlaying(true))
    audioRef.current.play().catch(() => {})
  }

  const getRandomIndex = () => {
    let randomIndex = index
    while (randomIndex === index) {
      randomIndex = Math.floor(Math.random() * queue.length)
    }
    return randomIndex
  }

  const handleNext = () => {
    if (!track) {
      return
    }
    if (repeat === 'one') {
      restart()
      return
    }
    if (shuffle && queue.length > 1) {
      playIndex(getRandomIndex())
      return
    }
    if (index + 1 < queue.length) {
      playIndex(index + 1)
    } else if (repeat === 'all') {
      playIndex(0)
    }
  }

  const handlePrev = () => {
    if (!track) {
      return
    }
    if (repeat === 'one') {
      restart()
      return
    }
    if (index > 0) {
      playIndex(index - 1)
    } else if (repeat === 'all') {
      playIndex(queue.length - 1)
    } else {
      restart()
    }
  }

  const handleEnded = () => {
    if (repeat === 'one') {
      restart()
      return
    }
    if (shuffle && queue.length > 1) {
      playIndex(getRandomIndex())
      return
    }
    if (index + 1 < queue.length) {
      playIndex(index + 1)
    } else if (repeat === 'all') {
      playIndex(0)
    } else {
      dispatch(setPlaying(false))
    }
  }

  const togglePlay = () => {
    if (!track) {
      return
    }
    dispatch(setPlaying(!isPlaying))
  }

  const handleSeek = (e) => {
    const value = Number(e.target.value)
    audioRef.current.currentTime = value
    setCurrentTime(value)
  }

  const handleVolume = (e) => {
    dispatch(setVolume(Number(e.target.value)))
  }

  const toggleMute = () => {
    if (volume > 0) {
      setLastVolume(volume)
      dispatch(setVolume(0))
    } else {
      dispatch(setVolume(lastVolume))
    }
  }

  let cover = <div className="player-cover bg-secondary rounded flex-shrink-0"></div>
  let info = (
    <div className="text-truncate">
      <p className="m-0 fw-bold text-truncate">Seleziona un brano</p>
      <p className="m-0 small text-secondary text-truncate">-</p>
    </div>
  )

  if (track) {
    cover = (
      <img
        src={track.album.cover_small}
        alt={track.title}
        className="player-cover rounded flex-shrink-0"
      />
    )
    let subtitle = (
      <Link
        to={`/artista/${track.artist.id}`}
        className="artist-link d-block small text-secondary text-decoration-none text-truncate"
      >
        {track.artist.name}
      </Link>
    )
    if (notice) {
      subtitle = <p className="m-0 small text-warning text-truncate">{notice}</p>
    }
    info = (
      <div className="text-truncate">
        <p className="m-0 fw-bold text-truncate">{track.title}</p>
        {subtitle}
      </div>
    )
  }

  let playIcon = <PlayCircleFill className="fs-2" />
  let playLabel = 'Riproduci'
  if (isPlaying) {
    playIcon = <PauseCircleFill className="fs-2" />
    playLabel = 'Pausa'
  }

  let shuffleClass = 'player-option p-0 text-secondary'
  if (shuffle) {
    shuffleClass = 'player-option active-option with-dot p-0 text-spotify'
  }

  let repeatIcon = <Repeat />
  let repeatClass = 'player-option p-0 text-secondary'
  if (repeat === 'all') {
    repeatClass = 'player-option active-option with-dot p-0 text-spotify'
  } else if (repeat === 'one') {
    repeatIcon = <Repeat1 />
    repeatClass = 'player-option active-option p-0 text-spotify'
  }

  let volumeIcon = <VolumeUpFill className="fs-5" />
  if (volume === 0) {
    volumeIcon = <VolumeMuteFill className="fs-5" />
  } else if (volume < 30) {
    volumeIcon = <VolumeUpFill className="fs-5 volume-1" />
  } else if (volume < 70) {
    volumeIcon = <VolumeUpFill className="fs-5 volume-2" />
  }

  let remaining = 0
  if (duration > currentTime) {
    remaining = duration - currentTime
  }

  const shuffleButton = (
    <Button
      variant="link"
      className={shuffleClass}
      aria-label="Riproduzione casuale"
      onClick={() => dispatch(toggleShuffle())}
    >
      <Shuffle />
    </Button>
  )

  const prevButton = (
    <Button variant="link" className="player-control p-0 text-white" aria-label="Brano precedente" onClick={handlePrev}>
      <SkipStartFill className="fs-5" />
    </Button>
  )

  const playButton = (
    <Button variant="link" className="player-control p-0 text-white" aria-label={playLabel} onClick={togglePlay}>
      {playIcon}
    </Button>
  )

  const nextButton = (
    <Button variant="link" className="player-control p-0 text-white" aria-label="Brano successivo" onClick={handleNext}>
      <SkipEndFill className="fs-5" />
    </Button>
  )

  const repeatButton = (
    <Button variant="link" className={repeatClass} aria-label="Ripeti" onClick={() => dispatch(toggleRepeat())}>
      {repeatIcon}
    </Button>
  )

  const progressBar = (
    <div className="d-flex align-items-center gap-2 w-100 small text-secondary">
      <span>{formatDuration(Math.floor(currentTime))}</span>
      <Form.Range
        className="player-range"
        min={0}
        max={duration || 0}
        step={0.1}
        value={currentTime}
        onChange={handleSeek}
        aria-label="Avanzamento del brano"
      />
      <span>-{formatDuration(Math.floor(remaining))}</span>
    </div>
  )

  const muteButton = (
    <Button variant="link" className="player-control p-0 text-white lh-1" aria-label="Muto" onClick={toggleMute}>
      {volumeIcon}
    </Button>
  )

  let volumeButtonClass = 'player-control p-0 text-white lh-1'
  if (volumeOpen) {
    volumeButtonClass = 'player-control p-0 text-spotify lh-1'
  }

  const volumePopover = (
    <Popover id="volume-popover" className="volume-popover">
      <Popover.Body className="d-flex flex-column align-items-center gap-2 p-2">
        <Form.Range
          className="player-range vertical-range"
          min={0}
          max={100}
          value={volume}
          onChange={handleVolume}
          aria-label="Volume"
        />
        {muteButton}
      </Popover.Body>
    </Popover>
  )

  return (
    <footer className="player fixed-bottom px-3 px-sm-4" style={{ backgroundColor: '#181818' }}>
      <audio
        ref={audioRef}
        onError={handleError}
        onPlaying={() => {
          skippedRef.current = 0
        }}
        onTimeUpdate={(e) => setCurrentTime(e.target.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.target.duration)}
        onEnded={handleEnded}
      />

      <div className="player-full align-items-center gap-3 h-100">
        <div className="d-flex align-items-center gap-3" style={{ flex: 1, minWidth: 0 }}>
          {cover}
          {info}
        </div>

        <div className="d-flex flex-column align-items-center gap-1" style={{ flex: 1 }}>
          <div className="d-flex align-items-center gap-3">
            {shuffleButton}
            {prevButton}
            {playButton}
            {nextButton}
            {repeatButton}
          </div>
          {progressBar}
        </div>

        <div className="d-flex align-items-center justify-content-end gap-2" style={{ flex: 1 }}>
          {muteButton}
          <Form.Range
            className="player-range"
            style={{ maxWidth: '120px' }}
            min={0}
            max={100}
            value={volume}
            onChange={handleVolume}
            aria-label="Volume"
          />
        </div>
      </div>

      <div className="player-compact align-items-center gap-2 h-100">
        {cover}
        <div className="flex-grow-1" style={{ minWidth: 0 }}>
          {info}
        </div>
        <div className="d-flex flex-column align-items-center gap-1 flex-shrink-0">
          <div className="d-flex align-items-center" style={{ gap: '12px' }}>
            {shuffleButton}
            {prevButton}
            {playButton}
            {nextButton}
            {repeatButton}
            <OverlayTrigger
              trigger="click"
              placement="top"
              rootClose
              overlay={volumePopover}
              onToggle={(nextShow) => setVolumeOpen(nextShow)}
            >
              <Button variant="link" className={volumeButtonClass} aria-label="Volume">
                {volumeIcon}
              </Button>
            </OverlayTrigger>
          </div>
          {progressBar}
        </div>
      </div>
    </footer>
  )
}

export default MyPlayer
