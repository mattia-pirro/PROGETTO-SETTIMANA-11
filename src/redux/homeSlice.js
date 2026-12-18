import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { DEEZER_URL, checkData } from '../api/config'

export const fetchGenres = createAsyncThunk('home/fetchGenres', async (genres) => {
  const results = await Promise.all(
    genres.map(async (genre) => {
      const response = await fetch(`${DEEZER_URL}/search?q=${encodeURIComponent(genre)}&limit=50`)
      const data = await checkData(response)
      return { name: genre, tracks: data.data }
    }),
  )
  return results
})

const homeSlice = createSlice({
  name: 'home',
  initialState: { genres: [], isLoading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchGenres.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchGenres.fulfilled, (state, action) => {
        state.isLoading = false
        state.genres = action.payload
      })
      .addCase(fetchGenres.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error.message
      })
  },
})

export default homeSlice.reducer
