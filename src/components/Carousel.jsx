import React, { useEffect, useState } from 'react'

const slides = [
  { src: '/images/del.jpg', alt: 'Delicious product' },
  { src: '/images/manji.png', alt: 'Manji product' },
  { src: '/images/milk.webp', alt: 'Milk product' },
  { src: '/images/dola.jpg', alt: 'Dola product' },
]

const Carousel = () => {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  const goToPrevious = () => {
    setActiveIndex((current) => (current - 1 + slides.length) % slides.length)
  }

  const goToNext = () => {
    setActiveIndex((current) => (current + 1) % slides.length)
  }

  return (
    <section style={{ marginBottom: '30px' }}>
      <div
        style={{
          position: 'relative',
          overflow: 'hidden',
          borderRadius: '16px',
          maxWidth: '1000px',
          margin: '0 auto',
          boxShadow: '0 14px 28px rgba(0,0,0,0.12)',
        }}
      >
        {slides.map((slide, index) => (
          <div
            key={slide.src}
            style={{
              opacity: index === activeIndex ? 1 : 0,
              transition: 'opacity 0.8s ease-in-out',
              position: index === activeIndex ? 'relative' : 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '500px',
              zIndex: index === activeIndex ? 2 : 1,
            }}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </div>
        ))}

        <button
          onClick={goToPrevious}
          style={{
            position: 'absolute',
            top: '50%',
            left: '14px',
            transform: 'translateY(-50%)',
            border: 'none',
            background: 'rgba(0,0,0,0.4)',
            color: '#fff',
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          aria-label="Previous slide"
        >
          ‹
        </button>

        <button
          onClick={goToNext}
          style={{
            position: 'absolute',
            top: '50%',
            right: '14px',
            transform: 'translateY(-50%)',
            border: 'none',
            background: 'rgba(0,0,0,0.4)',
            color: '#fff',
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          aria-label="Next slide"
        >
          ›
        </button>

        <div
          style={{
            display: 'flex',
            gap: '8px',
            justifyContent: 'center',
            position: 'absolute',
            bottom: '14px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 3,
          }}
        >
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                border: 'none',
                background: index === activeIndex ? '#fff' : 'rgba(255,255,255,0.6)',
                cursor: 'pointer',
                padding: 0,
              }}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Carousel