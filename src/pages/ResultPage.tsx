import React from 'react'
import { useLocation, Link } from 'react-router-dom'

const ResultPage: React.FC = () => {
  const loc = useLocation() as any
  const data = loc.state || { name:'-', email:'-', msg:'-' }
  return (
    <section>
      <h2>Datos recibidos</h2>
      <div className="card">
        <p><strong>Nombre:</strong> {data.name}</p>
        <p><strong>Email:</strong> {data.email}</p>
        <p><strong>Mensaje:</strong> {data.msg}</p>
      </div>
      <Link to="/form">Volver al formulario</Link>
    </section>
  )
}

export default ResultPage
