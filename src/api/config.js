export const DEEZER_URL = 'https://striveschool-api.herokuapp.com/api/deezer'

export const checkData = async (response) => {
  if (!response.ok) {
    throw new Error(`Errore ${response.status} nel caricamento dei dati`)
  }
  const result = await response.json()
  return result
}
