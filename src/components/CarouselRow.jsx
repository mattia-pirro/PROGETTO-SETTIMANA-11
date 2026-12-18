import { useEffect, useState } from 'react'
import { Button, Carousel, Col, Row } from 'react-bootstrap'
import { ChevronLeft, ChevronRight } from 'react-bootstrap-icons'
import MyTrack from './Track'
import MyAlbum from './Album'
import MyArtist from './Artist'

const getCardsPerSlide = () => {
  if (window.innerWidth < 576) {
    return 2
  }
  if (window.innerWidth < 768) {
    return 3
  }
  if (window.innerWidth < 1200) {
    return 4
  }
  return 6
}

function CarouselRow({ title, items, type }) {
  const [cardsPerSlide, setCardsPerSlide] = useState(getCardsPerSlide())
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const handleResize = () => {
      setCardsPerSlide(getCardsPerSlide())
      setActiveIndex(0)
    }
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const slides = []
  for (let i = 0; i < items.length; i += cardsPerSlide) {
    slides.push(items.slice(i, i + cardsPerSlide))
  }

  let index = activeIndex
  if (index > slides.length - 1) {
    index = 0
  }

  const goPrev = () => {
    if (index > 0) {
      setActiveIndex(index - 1)
    }
  }

  const goNext = () => {
    if (index < slides.length - 1) {
      setActiveIndex(index + 1)
    }
  }

  return (
    <section className="mb-4">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h2 className="h4 fw-bold m-0">{title}</h2>
        <div className="d-flex gap-2">
          <Button variant="dark" className="rounded-circle p-2 lh-1" aria-label="Precedenti" onClick={goPrev}>
            <ChevronLeft />
          </Button>
          <Button variant="dark" className="rounded-circle p-2 lh-1" aria-label="Successivi" onClick={goNext}>
            <ChevronRight />
          </Button>
        </div>
      </div>
      <Carousel interval={null} indicators={false} controls={false} wrap={false} activeIndex={index} onSelect={setActiveIndex}>
        {slides.map((slide, slideIndex) => (
          <Carousel.Item key={`${cardsPerSlide}-${slideIndex}`} className="p-1">
            <Row xs={cardsPerSlide} className="g-4">
              {slide.map((item) => {
                let content
                if (type === 'album') {
                  content = <MyAlbum album={item} />
                } else if (type === 'artist') {
                  content = <MyArtist artist={item} />
                } else {
                  content = <MyTrack track={item} queue={items} />
                }
                return <Col key={item.id}>{content}</Col>
              })}
            </Row>
          </Carousel.Item>
        ))}
      </Carousel>
    </section>
  )
}

export default CarouselRow
