import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Page from '../components/Page.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHead from '../components/SectionHead.jsx'
import TornEdge from '../components/TornEdge.jsx'
import NeonCat from '../components/NeonCat.jsx'
import { ArrowIcon, StarBurst } from '../components/Icons.jsx'
import { categories } from '../data/menu.js'
import { info } from '../data/info.js'
import s from './Home.module.css'

const ticker = ['Takis Fuego', 'Ruffles', 'Doritos', 'Pastor con piña', 'Ramen', 'Yakimeshi', 'Calpi', 'Oreo fritas', 'Kushiages']
const chips = categories.find((c) => c.id === 'chips-makis').items

export default function Home() {
  return (
    <Page className={s.home}>
      {/* HERO */}
      <section className={`wrap ${s.hero}`} aria-labelledby="hero-title">
        <div className={s.heroText}>
          <p className={s.kicker}>
            <span className={s.bubble}>Sushi & Ramen</span> León, Gto.
          </p>
          <h1 id="hero-title" className={s.h1}>
            <motion.span
              className={s.line}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 26, delay: 0.1 }}
            >
              Sushi
            </motion.span>
            <motion.span
              className={s.line}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 26, delay: 0.2 }}
            >
              con barrio<span className={s.dot}>.</span>
            </motion.span>
          </h1>
          <p className={`marker ${s.scribble}`}>más rollo, menos drama</p>
          <p className={s.lede}>
            Makis envueltos en Takis y Ruffles, ramen humeante y arroz frito que hace ruido. Aquí el sushi se
            come como se debe: con antojo, con los cuates y sin protocolo.
          </p>
          <div className={s.ctas}>
            <Link to="/carta" className="btn">
              Ver la carta <ArrowIcon />
            </Link>
            <Link to="/visitanos" className="btn btn--ghost">
              Cómo llegar
            </Link>
          </div>
        </div>

        <div className={s.heroArt}>
          <motion.figure
            className={`${s.photo} ${s.photoMain}`}
            initial={{ opacity: 0, rotate: 0, y: 30 }}
            animate={{ opacity: 1, rotate: -2.5, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.25 }}
          >
            <img src={import.meta.env.BASE_URL + 'images/maki-munich.jpg'} alt="Maki Munich: queso gouda gratinado con salsa chipotle y cebollín" width="512" height="460" />
            <figcaption className={s.tagYellow}>Munich</figcaption>
          </motion.figure>
          <motion.figure
            className={`${s.photo} ${s.photoSide}`}
            initial={{ opacity: 0, rotate: 0, y: 40 }}
            animate={{ opacity: 1, rotate: 4, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.4 }}
          >
            <img src={import.meta.env.BASE_URL + 'images/maki-ruffles.jpg'} alt="Maki Ruffles relleno de pastor con piña" width="513" height="460" />
            <figcaption className={s.tagYellow}>Ruffles</figcaption>
          </motion.figure>
          <motion.div
            className={s.burst}
            initial={{ scale: 0, rotate: -40 }}
            animate={{ scale: 1, rotate: -8 }}
            transition={{ type: 'spring', stiffness: 300, damping: 14, delay: 0.7 }}
          >
            <StarBurst className={s.burstSvg} />
            <span className={s.burstText}>
              <small>Especiales</small>$139
            </span>
          </motion.div>
          <span className={`kana ${s.vertical}`} aria-hidden="true">最高の寿司</span>
        </div>
      </section>

      {/* TICKER */}
      <div className={s.tickerClip} aria-hidden="true">
      <div className={s.ticker}>
        <div className={s.track}>
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i}>
              {t} <b>✕</b>
            </span>
          ))}
        </div>
      </div>
      </div>

      {/* 01 CHIPS MAKIS */}
      <section className={`wrap ${s.section}`} aria-labelledby="chips-title">
        <SectionHead folio="01" title="Lo que no pides en otro lado" kana="チップス" scribble="sí, con Takis" id="chips-title">
          La botana de la tiendita se volvió maki. Crujiente por fuera, tampico por encima y un relleno que no
          te esperas.
        </SectionHead>

        <div className={s.chipsGrid}>
          <Reveal className={s.chipsPhoto} rotate={-1.5}>
            <img src={import.meta.env.BASE_URL + 'images/makis-empanizados.jpg'} alt="Makis empanizados y cubiertos de chips, de cerca" loading="lazy" width="506" height="850" />
          </Reveal>
          <ol className={s.chipsList}>
            {chips.map((c, i) => (
              <Reveal as="li" key={c.id} delay={i * 0.06} className={s.chipsItem}>
                <span className={s.chipsNum}>{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className={s.chipsName}>{c.name}.</h3>
                  <p>{c.desc}</p>
                </div>
              </Reveal>
            ))}
            <li className={s.chipsMore}>
              <Link to="/carta#chips-makis" className={s.arrowLink}>
                Ver precios en la carta <ArrowIcon />
              </Link>
            </li>
          </ol>
        </div>
      </section>

      {/* 02 NOCHE */}
      <section className={s.night} aria-labelledby="noche-title">
        <TornEdge color="var(--night)" seed={3} />
        <div className={s.nightBody}>
          <div className={`wrap ${s.nightGrid}`}>
            <div className={s.nightText}>
              <SectionHead folio="02" title="De noche, el gato prende" kana="ネオン" scribble="y tú también" id="noche-title" light>
                Madera, concreto, faroles rojos y un maneki-neko de neón rosa que te saluda desde la pared. Ven con
                los cuates, con la cita o solo: aquí nadie te juzga si pides otro Calpi.
              </SectionHead>
              <Link to="/la-casa" className="btn btn--yellow">
                Conoce la casa <ArrowIcon />
              </Link>
            </div>
            <div className={s.nightArt}>
              <NeonCat size={220} className={s.cat} />
              <Reveal className={s.nightPhoto} rotate={2}>
                <img src={import.meta.env.BASE_URL + 'images/neon-gato-yakimeshi.jpg'} alt="Yakimeshi, kushiage y agua de jamaica bajo el gato de neón rosa" loading="lazy" width="721" height="908" />
              </Reveal>
            </div>
          </div>
        </div>
        <TornEdge color="var(--night)" seed={11} flip />
      </section>

      {/* 03 RAMEN */}
      <section className={`wrap ${s.section} ${s.ramen}`} aria-labelledby="ramen-title">
        <Reveal className={s.ramenPhoto}>
          <img src={import.meta.env.BASE_URL + 'images/ramen-shoyu.jpg'} alt="Ramen shoyu con huevo, narutomaki, pollo y alga en tazón negro" loading="lazy" width="723" height="775" />
          <span className={s.ramenPrice} aria-label="Precio: 145 pesos">$145</span>
        </Reveal>
        <div className={s.ramenText}>
          <SectionHead folio="03" title="Ramen" kana="ラーメン" scribble="pa’l frío leonés" id="ramen-title" />
          <dl className={s.ramenList}>
            <div>
              <dt>Shoyu.</dt>
              <dd>Caldo de pollo con toque de pescado y cerdo; vegetales, huevo y alga.</dd>
            </div>
            <div>
              <dt>Miso.</dt>
              <dd>Caldo de pollo y cerdo con pasta miso; vegetales, huevo y alga.</dd>
            </div>
          </dl>
          <p className={s.proteins}>
            <span>Tú eliges:</span> cerdo · pollo · arrachera
          </p>
        </div>
      </section>

      {/* GRAFFITI / PRUEBA SOCIAL */}
      <section className={`wrap ${s.wall}`} aria-labelledby="pared-title">
        <Reveal className={s.wallPhoto} rotate={-1}>
          <img src={import.meta.env.BASE_URL + 'images/graffiti-todas-las-noches.jpg'} alt="Pared con grafiti que dice: Todas las noches pienso en Rollito Urban" loading="lazy" width="715" height="830" />
        </Reveal>
        <div className={s.wallText}>
          <h2 id="pared-title" className={s.wallQuote}>
            “Todas las noches pienso en Rollito Urban.”
          </h2>
          <p className={s.wallBy}>— Una pared en León. No fuimos nosotros. (Bueno, tal vez.)</p>
          <div className={s.rating}>
            <span className={s.ratingNum}>{info.rating.stars}</span>
            <span>
              en Google Maps
              <br />
              <small>
                {info.rating.reviews} reseñas · {info.rating.price}
              </small>
            </span>
          </div>
        </div>
      </section>

      {/* CIERRE */}
      <section className={`wrap ${s.closing}`} aria-labelledby="cierre-title">
        <Reveal className={s.closingCard}>
          <p className="kana" aria-hidden="true">メキシコ</p>
          <h2 id="cierre-title" className={s.closingTitle}>
            ¿Antojo a las 10 de la noche<span className={s.dot}>?</span>
          </h2>
          <p className={s.closingSub}>Ya sabes dónde. Arma tu pedido desde la carta con el + y pásalo a recoger, calientito.</p>
          <div className={s.ctas}>
            <Link to="/carta" className="btn">
              Armar mi pedido <ArrowIcon />
            </Link>
            <Link to="/visitanos" className="btn btn--ghost">
              Cómo llegar
            </Link>
          </div>
        </Reveal>
      </section>
    </Page>
  )
}
