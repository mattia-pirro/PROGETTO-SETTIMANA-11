export const getAlbums = (tracks) => {
  const albums = []
  tracks.forEach((track) => {
    if (albums.length < 12 && !albums.find((album) => album.id === track.album.id)) {
      albums.push({ ...track.album, artist: track.artist })
    }
  })
  return albums
}

export const getArtists = (tracks) => {
  const artists = []
  tracks.forEach((track) => {
    if (artists.length < 12 && !artists.find((artist) => artist.id === track.artist.id)) {
      artists.push(track.artist)
    }
  })
  return artists
}

export const getTopGenres = (recent) => {
  const counts = {}
  recent.forEach((track) => {
    if (track.genre) {
      if (counts[track.genre]) {
        counts[track.genre] = counts[track.genre] + 1
      } else {
        counts[track.genre] = 1
      }
    }
  })

  const genres = Object.keys(counts).toSorted((a, b) => counts[b] - counts[a])
  const defaultGenres = ['Pop', 'Rock']
  defaultGenres.forEach((genre) => {
    if (!genres.includes(genre)) {
      genres.push(genre)
    }
  })
  return genres.slice(0, 2)
}

export const sortTracks = (tracks, sort) => {
  if (sort === 'title') {
    return tracks.toSorted((a, b) => a.title.localeCompare(b.title))
  }
  if (sort === 'duration') {
    return tracks.toSorted((a, b) => a.duration - b.duration)
  }
  return tracks
}

export const sortAlbums = (albums, sort, albumDurations) => {
  if (sort === 'title') {
    return albums.toSorted((a, b) => a.title.localeCompare(b.title))
  }
  if (sort === 'duration') {
    return albums.toSorted((a, b) => (albumDurations[a.id] || 0) - (albumDurations[b.id] || 0))
  }
  return albums
}

export const sortArtists = (artists, sort) => {
  if (sort === 'title') {
    return artists.toSorted((a, b) => a.name.localeCompare(b.name))
  }
  return artists
}

export const formatDuration = (seconds) => {
  const minutes = Math.floor(seconds / 60)
  const rest = seconds % 60
  return `${minutes}:${String(rest).padStart(2, '0')}`
}

export const formatTotalDuration = (seconds) => {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  if (hours > 0) {
    return `${hours} h ${minutes} min`
  }
  return `${minutes} min`
}
