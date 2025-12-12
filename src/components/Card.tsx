import React from 'react'

type Props = { title: string, text: string, img?: string }

const Card: React.FC<Props> = ({ title, text, img }) => (
  <div className="card">
    {img && <img src={img} alt={title} />}
    <h3>{title}</h3>
    <p>{text}</p>
  </div>
)

export default Card
