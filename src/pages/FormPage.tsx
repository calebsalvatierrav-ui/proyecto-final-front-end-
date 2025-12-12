import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const FormPage: React.FC = () => {
  const { t } = useTranslation()
  const [name,setName] = useState('')
  const [email,setEmail] = useState('')
  const [msg,setMsg] = useState('')
  const nav = useNavigate()
  const submit = (e:React.FormEvent) => {
    e.preventDefault()
    nav('/result', { state: { name, email, msg } })
  }
  return (
    <section>
      <h2>{t('nav.form')}</h2>
      <form className="form" onSubmit={submit}>
        <label>{t('form.name')}</label>
        <input value={name} onChange={e=>setName(e.target.value)} required />
        <label>{t('form.email')}</label>
        <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <label>Mensaje</label>
        <textarea value={msg} onChange={e=>setMsg(e.target.value)} rows={5} />
        <button type="submit">{t('form.send')}</button>
      </form>
    </section>
  )
}

export default FormPage
