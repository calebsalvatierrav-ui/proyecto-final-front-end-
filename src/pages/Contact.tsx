import React from 'react'
import Card from '../components/Card'

const Contact: React.FC = () => (
  <section>
    <h2>Contacto</h2>
    <Card title="Dirección" text="Calle Bolivar 123" />
    <Card title="Teléfono" text="+591 75896321" />
    <Card title="Email" text="calebivan@gmail.com" />
  </section>
)
export default Contact
