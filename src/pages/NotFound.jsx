import notFound from '../assets/notfound.png'

function NotFound() {
  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '70vh' }}>
      <img src={notFound} alt="Pagina non trovata" className="img-fluid w-100" style={{ maxWidth: '500px' }} />
    </div>
  )
}

export default NotFound
