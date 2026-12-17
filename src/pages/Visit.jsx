import { useState } from 'react'
import Page from '../components/Page.jsx'
import Reveal from '../components/Reveal.jsx'
import NeonCat from '../components/NeonCat.jsx'
import { PinIcon, ClockIcon, ChatIcon, CameraIcon, ArrowIcon } from '../components/Icons.jsx'
import { info } from '../data/info.js'
import s from './Visit.module.css'
import MapEmbed from '../components/MapEmbed.jsx'

export default function Visit() {
  const [loc, setLoc] = useState(info.locations[0].id)
  const current = info.locations.find((l) => l.id === loc)
  const today = new Date().getDay() // 0 domingo

  const todayRow = (days) => {
    if (today === 1) return days === 'Lunes'
    if (today >= 2 && today <= 4) return days.startsWith('Martes')
    if (today === 5 || today === 6) return days.startsWith('Viernes')
    return days === 'Domingo'
  }

  return (
    <Page title="Visítanos">
      <section className={`wrap ${s.intro}`}>
        <h1 className={s.h1}>
          Aquí andamos<span>.</span>
        </h1>
        <p className={s.lede}>En el Centro de León. Llega con hambre, el gato hace el resto.</p>
      </section>

      <section className={`wrap ${s.grid}`} aria-label="Ubicación y horario">
        <div className={s.mapCol}>
          <div className={s.switch} role="tablist" aria-label="Elige sucursal">
            {info.locations.map((l) => (
              <button
                key={l.id}
                role="tab"
                type="button"
                aria-selected={loc === l.id}
                className={`${s.tabBtn} ${loc === l.id ? s.tabOn : ''}`}
                onClick={() => setLoc(l.id)}
              >
                {l.name}
              </button>
            ))}
          </div>
          <div className={s.map}>
            <MapEmbed
              key={current.id}
              title={`Mapa de Rollito Urban ${current.name}`}
              src={current.embed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className={s.addr}>
            <PinIcon />
            <div>
              <p className={s.addrMain}>{current.address}</p>
              <p>{current.city}</p>
              <p className={s.source}>Fuente: {current.source}</p>
            </div>
            <a href={current.maps} target="_blank" rel="noreferrer" className="btn">
              Abrir en Maps <ArrowIcon />
            </a>
          </div>
        </div>

        <div className={s.side}>
          <Reveal className={s.card}>
            <h2 className={s.h2}>
              <ClockIcon /> Horario
            </h2>
            <dl className={s.hours}>
              {info.hours.map((h) => (
                <div key={h.days} className={todayRow(h.days) ? s.today : undefined}>
                  <dt>
                    {h.days}
                    {todayRow(h.days) && <span className={s.hoy}>hoy</span>}
                  </dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal className={`${s.card} ${s.cardDark}`} delay={0.1}>
            <NeonCat size={90} className={s.miniCat} wave />
            <h2 className={s.h2}>Échanos un grito</h2>
            <ul className={s.contacts}>
              <li>
                <a href={info.whatsapp} target="_blank" rel="noreferrer">
                  <ChatIcon />
                  <span>
                    WhatsApp
                    <small>{info.phoneDisplay}</small>
                  </span>
                </a>
              </li>
              <li>
                <a href={info.instagram} target="_blank" rel="noreferrer">
                  <CameraIcon />
                  <span>
                    Instagram
                    <small>{info.instagramHandle}</small>
                  </span>
                </a>
              </li>
            </ul>
          </Reveal>

          <Reveal className={s.photo} delay={0.15} rotate={-1.5}>
            <img src={import.meta.env.BASE_URL + 'images/local-progreso.jpg'} alt="Interior de Rollito Urban en calle Progreso: barra, bancos altos y neón rosa" loading="lazy" width="360" height="196" />
            <span className={s.photoTag}>Calle Progreso</span>
          </Reveal>
        </div>
      </section>

      <section className={`wrap ${s.tips}`} aria-labelledby="tips-title">
        <h2 id="tips-title" className={s.tipsTitle}>
          Tips de la casa<span>.</span>
        </h2>
        <ul>
          <li><span className="marker">01</span> ¿Vas en grupo? Escríbenos antes por WhatsApp y te apartamos mesa.</li>
          <li><span className="marker">02</span> ¿Prisa? Arma tu pedido desde la carta y nomás pasas por él.</li>
          <li><span className="marker">03</span> Rango por persona: {info.rating.price.replace(' por persona', '')}. Sales lleno, palabra.</li>
        </ul>
      </section>
    </Page>
  )
}
