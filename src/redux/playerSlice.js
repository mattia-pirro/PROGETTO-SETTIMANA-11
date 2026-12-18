import { createSlice } from '@reduxjs/toolkit'

const playerSlice = createSlice({
  name: 'player',
  initialState: { queue: [], index: 0, isPlaying: false, playCount: 0, repeat: 'off', shuffle: false, volume: 50 },
  reducers: {
    playQueue: (state, action) => {
      state.queue = action.payload.queue
      state.index = action.payload.index
      state.isPlaying = true
      state.playCount = state.playCount + 1
    },
    setPlaying: (state, action) => {
      state.isPlaying = action.payload
    },
    toggleRepeat: (state) => {
      if (state.repeat === 'off') {
        state.repeat = 'all'
      } else if (state.repeat === 'all') {
        state.repeat = 'one'
      } else {
        state.repeat = 'off'
      }
    },
    setVolume: (state, action) => {
      state.volume = action.payload
    },
    toggleShuffle: (state) => {
      state.shuffle = !state.shuffle
    },
  },
})

export const selectCurrentTrackId = (state) => {
  if (state.player.queue.length === 0) {
    return null
  }
  return state.player.queue[state.player.index].id
}

export const { playQueue, setPlaying, setVolume, toggleRepeat, toggleShuffle } = playerSlice.actions
export default playerSlice.reducer
