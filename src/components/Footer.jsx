import { Link } from 'react-router-dom'
import Wordmark from './Wordmark.jsx'
import TornEdge from './TornEdge.jsx'
import { CameraIcon, ChatIcon, PinIcon } from './Icons.jsx'
import { info } from '../data/info.js'
import styles from './Footer.module.css'
import { useOrder } from '../hooks/OrderContext.jsx'

export default function Footer() {
  const { count } = useOrder()
  return (
    <footer className={styles.footer}>
      <TornEdge color="var(--night)" seed={31} />
      <div className={`${styles.body} ${count > 0 ? styles.withBar : ''}`}>
        <div className={`wrap ${styles.grid}`}>
          <div className={styles.brand}>
            <Wordmark size="l" invert />
            <p className={`marker ${styles.tag}`}>#másrollomenosdrama</p>
            <p className={styles.small}>Sushi & ramen de barrio en León, Gto.</p>
          </div>

          <div>
            <h2 className={styles.h}>Dónde</h2>
            <ul className={styles.list}>
              {info.locations.map((l) => (
                <li key={l.id}>
                  <a href={l.maps} target="_blank" rel="noreferrer" className={styles.iconLink}>
                    <PinIcon />
                    <span>
                      <strong>{l.address}</strong>
                      <br />
                      {l.city}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={styles.h}>Horario</h2>
            <dl className={styles.hours}>
              {info.hours.map((h) => (
                <div key={h.days}>
                  <dt>{h.days}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h2 className={styles.h}>Échanos un grito</h2>
            <ul className={styles.list}>
              <li>
                <a href={info.instagram} target="_blank" rel="noreferrer" className={styles.iconLink}>
                  <CameraIcon /> <span>{info.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a href={info.whatsapp} target="_blank" rel="noreferrer" className={styles.iconLink}>
                  <ChatIcon /> <span>WhatsApp {info.phoneDisplay}</span>
                </a>
              </li>
            </ul>
            <nav aria-label="Pie de página" className={styles.mini}>
              <Link to="/carta">Carta</Link>
              <Link to="/la-casa">La casa</Link>
              <Link to="/visitanos">Visítanos</Link>
            </nav>
          </div>
        </div>
        <div className={`wrap ${styles.legal}`}>
          <span>© {new Date().getFullYear()} Rollito Urban® · León de los Aldama, Gto.</span>
          <span className="kana" aria-hidden="true">東京 · メキシコ</span>
        </div>
      </div>
    </footer>
  )
}
