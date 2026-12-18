import { configureStore } from '@reduxjs/toolkit'
import favouritesReducer from './favouritesSlice'
import searchReducer from './searchSlice'
import homeReducer from './homeSlice'
import playerReducer from './playerSlice'
import recentReducer from './recentSlice'
import { queryApi } from './queryApi'

const STORAGE_KEY = 'spotify_state'

const loadState = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) {
      return undefined
    }
    return JSON.parse(saved)
  } catch {
    return undefined
  }
}

const saveState = (state) => {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ favourites: state.favourites, recent: state.recent }),
    )
  } catch {
  }
}

const store = configureStore({
  reducer: {
    favourites: favouritesReducer,
    search: searchReducer,
    home: homeReducer,
    player: playerReducer,
    recent: recentReducer,
    [queryApi.reducerPath]: queryApi.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(queryApi.middleware),
  preloadedState: loadState(),
})

store.subscribe(() => {
  saveState(store.getState())
})

export default store
