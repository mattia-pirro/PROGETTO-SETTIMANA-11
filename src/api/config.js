export const DEEZER_URL = 'https://striveschool-api.herokuapp.com/api/deezer'
export const AUDIODB_URL = 'https://www.theaudiodb.com/api/v1/json/123'

export const checkData = async (response) => {
  if (!response.ok) {
    throw new Error(`Errore ${response.status} nel caricamento dei dati`)
  }
  const result = await response.json()
  if (result.error) {
    throw new Error(`Errore nel caricamento dei dati: ${result.error.message}`)
  }
  return result
}
