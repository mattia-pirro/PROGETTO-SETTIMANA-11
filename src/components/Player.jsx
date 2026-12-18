import { Button, Form } from 'react-bootstrap'
import { Shuffle, SkipStartFill, PlayCircleFill, SkipEndFill, Repeat, VolumeUpFill } from 'react-bootstrap-icons'

function MyPlayer() {
  return (
    <footer
      className="player fixed-bottom d-flex align-items-center gap-3 px-4"
      style={{ backgroundColor: '#181818', height: '90px' }}
    >
      <div className="d-flex align-items-center gap-3" style={{ flex: 1, minWidth: 0 }}>
        <div className="bg-secondary rounded flex-shrink-0" style={{ width: '56px', height: '56px' }}></div>
        <div className="text-truncate">
          <p className="m-0 fw-bold text-truncate">Seleziona un brano</p>
          <p className="m-0 small text-secondary text-truncate">-</p>
        </div>
      </div>

      <div className="d-flex flex-column align-items-center gap-1" style={{ flex: 1 }}>
        <div className="d-flex align-items-center gap-3">
          <Button variant="link" className="p-0 text-secondary" aria-label="Riproduzione casuale">
            <Shuffle />
          </Button>
          <Button variant="link" className="p-0 text-white" aria-label="Brano precedente">
            <SkipStartFill className="fs-5" />
          </Button>
          <Button variant="link" className="p-0 text-white" aria-label="Riproduci">
            <PlayCircleFill className="fs-2" />
          </Button>
          <Button variant="link" className="p-0 text-white" aria-label="Brano successivo">
            <SkipEndFill className="fs-5" />
          </Button>
          <Button variant="link" className="p-0 text-secondary" aria-label="Ripeti">
            <Repeat />
          </Button>
        </div>
        <div className="d-flex align-items-center gap-2 w-100 small text-secondary">
          <span>0:00</span>
          <Form.Range className="player-range" value={0} readOnly />
          <span>-0:00</span>
        </div>
      </div>

      <div className="d-flex align-items-center justify-content-end gap-2" style={{ flex: 1 }}>
        <VolumeUpFill className="fs-5" />
        <Form.Range className="player-range" style={{ maxWidth: '120px' }} value={50} readOnly />
      </div>
    </footer>
  )
}

export default MyPlayer
