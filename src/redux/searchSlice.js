import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { DEEZER_URL, checkData } from '../api/config'

export const searchTracks = createAsyncThunk('search/fetch', async (query, { signal }) => {
  const response = await fetch(`${DEEZER_URL}/search?q=${encodeURIComponent(query)}&limit=50`, { signal })
  const data = await checkData(response)
  return data.data
})

const searchSlice = createSlice({
  name: 'search',
  initialState: { list: [], query: null, isLoading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(searchTracks.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(searchTracks.fulfilled, (state, action) => {
        state.isLoading = false
        state.list = action.payload
        state.query = action.meta.arg
      })
      .addCase(searchTracks.rejected, (state, action) => {
        if (action.meta.aborted) {
          return
        }
        state.isLoading = false
        state.error = action.error.message
      })
  },
})

export default searchSlice.reducer
