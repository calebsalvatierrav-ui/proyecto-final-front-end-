import React, { useEffect, useState } from 'react'

// Importa las imágenes como módulos
import pres1 from '../assets/Present1.jpeg'
import pres2 from '../assets/presentaciones0_8061.jpeg'
import foto1 from '../assets/foto32_90.jpg'

const images = [pres1, pres2, foto1]

const BannerCarousel: React.FC = () => {
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % images.length), 3500)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="banner">
      {images.map((src, i) => (
        <img key={i} src={src} className={i === idx ? 'show' : ''} alt={`slide-${i}`} />
      ))}
    </div>
  )
}

export default BannerCarousel
