import { createSlice } from '@reduxjs/toolkit'

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState: { list: [] },
  reducers: {
    addFavourite: (state, action) => {
      if (!state.list.find((track) => track.id === action.payload.id)) {
        state.list.push(action.payload)
      }
    },
    removeFavourite: (state, action) => {
      state.list = state.list.filter((track) => track.id !== action.payload)
    },
    clearFavourites: (state) => {
      state.list = []
    },
  },
})

export const selectFavourites = (state) => state.favourites.list

export const selectFavouritesCount = (state) => state.favourites.list.length

export const selectTotalDuration = (state) => {
  let total = 0
  state.favourites.list.forEach((track) => {
    total = total + track.duration
  })
  return total
}

export const { addFavourite, removeFavourite, clearFavourites } = favouritesSlice.actions
export default favouritesSlice.reducer
