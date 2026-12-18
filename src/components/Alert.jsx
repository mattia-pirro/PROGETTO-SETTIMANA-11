import { Alert } from 'react-bootstrap'

function MyAlert({ message }) {
  return (
    <Alert variant="danger" className="my-3">
      {message}
    </Alert>
  )
}

export default MyAlert
