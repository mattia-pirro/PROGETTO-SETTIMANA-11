import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { DEEZER_URL, checkData } from '../api/config'
import { playQueue } from './playerSlice'

const findAlbumGenre = (list, track) => {
  const sameAlbum = list.find((item) => item.album.id === track.album.id && item.genre)
  if (sameAlbum) {
    return sameAlbum.genre
  }
  return null
}

export const fetchGenre = createAsyncThunk('recent/fetchGenre', async (track, { getState }) => {
  const knownGenre = findAlbumGenre(getState().recent.list, track)
  if (knownGenre) {
    return { id: track.id, genre: knownGenre }
  }
  const response = await fetch(`${DEEZER_URL}/album/${track.album.id}`)
  const data = await checkData(response)
  let genre = null
  if (data.genres.data.length > 0) {
    genre = data.genres.data[0].name
  }
  return { id: track.id, genre: genre }
})

const recentSlice = createSlice({
  name: 'recent',
  initialState: { list: [] },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(playQueue, (state, action) => {
        const track = action.payload.queue[action.payload.index]
        const oldTrack = state.list.find((item) => item.id === track.id)
        state.list = state.list.filter((item) => item.id !== track.id)
        let genre = findAlbumGenre(state.list, track)
        if (oldTrack && oldTrack.genre) {
          genre = oldTrack.genre
        }
        state.list.unshift({ ...track, genre: genre })
        state.list = state.list.slice(0, 12)
      })
      .addCase(fetchGenre.fulfilled, (state, action) => {
        const track = state.list.find((item) => item.id === action.payload.id)
        if (track) {
          track.genre = action.payload.genre
        }
      })
  },
})

export default recentSlice.reducer
