import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { AUDIODB_URL, DEEZER_URL } from '../api/config'

export const queryApi = createApi({
  reducerPath: 'queryApi',
  baseQuery: fetchBaseQuery({ baseUrl: DEEZER_URL }),
  endpoints: (builder) => ({
    getAlbum: builder.query({
      query: (id) => `/album/${id}`,
    }),
    getArtist: builder.query({
      query: (id) => `/artist/${id}`,
    }),
    getArtistTop: builder.query({
      query: (id) => `/artist/${id}/top?limit=10`,
    }),
    getArtistAlbums: builder.query({
      query: (id) => `/artist/${id}/albums?limit=50`,
    }),
    getArtistBio: builder.query({
      query: (name) => `${AUDIODB_URL}/search.php?s=${encodeURIComponent(name)}`,
    }),
  }),
})

export const {
  useGetAlbumQuery,
  useGetArtistQuery,
  useGetArtistTopQuery,
  useGetArtistAlbumsQuery,
  useGetArtistBioQuery,
} = queryApi
