import { Link } from 'react-router-dom'
import Page from '../components/Page.jsx'
import NeonCat from '../components/NeonCat.jsx'
import s from './NotFound.module.css'

export default function NotFound() {
  return (
    <Page title="No está">
      <section className={`wrap ${s.box}`}>
        <NeonCat size={180} title="El gato de la suerte, confundido" />
        <h1 className={s.h1}>
          Aquí no hay<br />rollo<span>.</span>
        </h1>
        <p className="marker">(ni drama, ni página)</p>
        <Link to="/" className="btn">Volver al inicio</Link>
      </section>
    </Page>
  )
}
