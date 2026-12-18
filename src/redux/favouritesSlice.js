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
  },
})

export const { addFavourite, removeFavourite } = favouritesSlice.actions
export default favouritesSlice.reducer
