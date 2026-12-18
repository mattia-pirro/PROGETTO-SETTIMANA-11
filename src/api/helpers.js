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
