import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

type Props = { theme: string, setTheme: (t:'light'|'dark') => void }

const Header: React.FC<Props> = ({ theme, setTheme }) => {
  const { t, i18n } = useTranslation()
  const changeLang = (lng: string) => i18n.changeLanguage(lng)
  return (
    <header className="header">
      <div className="logo">ProductVent</div>
      <nav className="nav">
        <Link to="/">{t('nav.home')}</Link>
        <Link to="/services">{t('nav.services')}</Link>
        <Link to="/about">{t('nav.about')}</Link>
        <Link to="/contact">{t('nav.contact')}</Link>
        <Link to="/form">{t('nav.form')}</Link>
        <select onChange={e=>changeLang(e.target.value)} defaultValue={i18n.language} aria-label="Idioma">
          <option value="es">ES</option>
          <option value="en">EN</option>
        </select>
        <button onClick={()=>setTheme(theme==='light'?'dark':'light')}>{theme==='light'?'🌙':'☀️'}</button>
      </nav>
      <button className="hamburger" aria-label="menu">☰</button>
    </header>
  )
}
export default Header

