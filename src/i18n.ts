import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  en: {
    translation: {
      nav: { home: 'Home', services: 'Services', about: 'About', contact: 'Contact', form: 'Form' },
      home: { title: 'Welcome', subtitle: 'This is the design example' },
      form: { name: 'Name', email: 'Email', send: 'Send' }
    }
  },
  es: {
    translation: {
      nav: { home: 'Inicio', services: 'Servicios', about: 'Acerca', contact: 'Contacto', form: 'Formulario' },
      home: { title: 'Bienvenido', subtitle: 'Este es el diseño de ejemplo' },
      form: { name: 'Nombre', email: 'Correo', send: 'Enviar' }
    }
  }
}

i18n.use(initReactI18next).init({
  resources,
  lng: 'es',
  fallbackLng: 'es',
  interpolation: { escapeValue: false }
})

export default i18n
