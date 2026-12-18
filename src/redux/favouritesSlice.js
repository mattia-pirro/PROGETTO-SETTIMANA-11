import { createSlice } from '@reduxjs/toolkit'

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState: { list: [] },
  reducers: {
    addFavourite: (state, action) => {
      if (!state.list.find((song) => song.id === action.payload.id)) {
        state.list.push(action.payload)
      }
    },
    removeFavourite: (state, action) => {
      state.list = state.list.filter((song) => song.id !== action.payload)
    },
  },
})

export const { addFavourite, removeFavourite } = favouritesSlice.actions
export default favouritesSlice.reducer
