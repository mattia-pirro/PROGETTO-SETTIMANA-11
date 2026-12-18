import { createSlice } from '@reduxjs/toolkit'

const playerSlice = createSlice({
  name: 'player',
  initialState: { queue: [], index: 0 },
  reducers: {
    playQueue: (state, action) => {
      state.queue = action.payload.queue
      state.index = action.payload.index
    },
  },
})

export const { playQueue } = playerSlice.actions
export default playerSlice.reducer
