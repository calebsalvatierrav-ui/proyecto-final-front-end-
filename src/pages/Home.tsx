import React from 'react'
import BannerCarousel from '../components/BannerCarousel'
import Card from '../components/Card'
import { useTranslation } from 'react-i18next'

// Import de imágenes como módulos ES6
import productoA from '../assets/productosA.webp'
import productoB from '../assets/productosB.webp'
import productoC from '../assets/productosC.webp'

const Home: React.FC = () => {
  const { t } = useTranslation()
  return (
    <section>
      <BannerCarousel />
      <h1>{t('home.title')}</h1>
      <p>{t('home.subtitle')}</p>
      <div className="grid">
        <Card title="Lampara De Lava" text="Lampara de piedra de lava minimalista" img={productoA} />
        <Card title="Luces Led" text="Luces led para adornar tus espacios y hacerlos brillantes" img={productoB} />
        <Card title="Adaptador" text="para adaptar tus necesidades" img={productoC} />
      </div>
    </section>
  )
}

export default Home
