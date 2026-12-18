import { Spinner } from 'react-bootstrap'

function MySpinner() {
  return (
    <div className="text-center my-4">
      <Spinner animation="border" role="status" className="text-spotify">
        <span className="visually-hidden">Caricamento...</span>
      </Spinner>
    </div>
  )
}

export default MySpinner
