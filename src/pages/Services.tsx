import React from 'react'
import Card from '../components/Card'

// Importa imágenes desde assets (usa las que tengas disponibles)
import serv1Img from '../assets/Planta.png'
import serv2Img from '../assets/niños.png'
import serv3Img from '../assets/baño.png'

const Services: React.FC = () => (
  <section>
    <h2>Servicios</h2>
    <div className="grid">
      <Card 
        title="Plantas de Cocina" 
        text="Instalación y mantenimiento de plantas de cocina para tu hogar" 
        img={serv1Img} 
      />
      <Card 
        title="Cuidado de Niños" 
        text="Servicios profesionales de cuidado y entretenimiento infantil" 
        img={serv2Img} 
      />
      <Card 
        title="Reparación de Baños" 
        text="Soluciones rápidas y efectivas para cualquier problema en tu baño" 
        img={serv3Img} 
      />
    </div>
  </section>
)

export default Services
