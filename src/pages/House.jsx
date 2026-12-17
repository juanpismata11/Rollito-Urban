import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Page from '../components/Page.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHead from '../components/SectionHead.jsx'
import TornEdge from '../components/TornEdge.jsx'
import { ArrowIcon } from '../components/Icons.jsx'
import s from './House.module.css'

const gallery = [
  { src: import.meta.env.BASE_URL + 'images/espacio-faroles-rojos.jpg', alt: 'Pared de faroles rojos y mural de ladrillo con grafiti', cap: 'La pared de faroles', w: 512, h: 645 },
  { src: import.meta.env.BASE_URL + 'images/neon-gato-ramen.jpg', alt: 'Ramen frente al gato de neón rosa', cap: 'Ramen con vista al gato', w: 386, h: 638 },
  { src: import.meta.env.BASE_URL + 'images/mesa-mural-gato.jpg', alt: 'Clienta brindando con un smoothie de mango frente al mural del gato de la suerte', cap: 'El mural del maneki-neko', w: 512, h: 640 },
  { src: import.meta.env.BASE_URL + 'images/espacio-linternas.jpg', alt: 'Salón con linternas de papel y techo de madera', cap: 'Linternas y madera', w: 510, h: 470 },
  { src: import.meta.env.BASE_URL + 'images/neon-gato-coctel.jpg', alt: 'Copa rosa bajo luz neón morada', cap: 'Ya de noche', w: 378, h: 478 },
  { src: import.meta.env.BASE_URL + 'images/bebidas-mango-y-jamaica.jpg', alt: 'Dos bebidas, mango y jamaica escarchada, junto a un torii rojo', cap: 'Mango y jamaica', w: 502, h: 640 },
  { src: import.meta.env.BASE_URL + 'images/rollitos-y-bowl.jpg', alt: 'Rollos primavera con salsa y bowl de arroz con aguacate y camarón', cap: 'Para compartir (o no)', w: 516, h: 845 },
  { src: import.meta.env.BASE_URL + 'images/feli-2026.jpg', alt: 'Post de Año Nuevo: Feli 2026 con un plato de sushi bowls', cap: 'Feli 2026', w: 722, h: 898 },
]

export default function House() {
  const [open, setOpen] = useState(null)

  return (
    <Page title="La casa">
      <section className={`wrap ${s.intro}`}>
        <p className={s.kicker}>
          <span className="kana" aria-hidden="true">東京 → メキシコ</span>
        </p>
        <h1 className={s.h1}>
          La evolución <br />
          del sushi<span>.</span>
        </h1>
        <div className={s.manifesto}>
          <p className={s.big}>
            No somos un restaurante japonés de mantel. Somos el lugar donde el sushi se encontró con la tiendita de la
            esquina, el trompo de pastor y el antojo de las once de la noche.
          </p>
          <p>
            Aquí el maki se envuelve en Takis, el arroz frito lleva Takis también (se llama Takimeshi), y la carta se imprime en papel rosa como fanzine. Nos tomamos en serio el sabor y
            nada más. Lo demás es rollo.
          </p>
          <p className={`marker ${s.sign}`}>#másrollomenosdrama</p>
        </div>
      </section>

      <section className={s.rules} aria-labelledby="reglas-title">
        <TornEdge color="var(--rollito-red)" seed={5} />
        <div className={s.rulesBody}>
          <div className="wrap">
            <h2 id="reglas-title" className="visually-hidden">Reglas de la casa</h2>
            <ol className={s.ruleList}>
              <Reveal as="li" className={s.rule}>
                <span className={s.ruleNum}>01</span>
                <p>
                  <strong>El sushi también es de barrio.</strong> Si lleva chiles toreados, mejor.
                </p>
              </Reveal>
              <Reveal as="li" className={s.rule} delay={0.08}>
                <span className={s.ruleNum}>02</span>
                <p>
                  <strong>Nadie te juzga</strong> por pedir el maki de Ruffles. Nosotros también lo pedimos.
                </p>
              </Reveal>
              <Reveal as="li" className={s.rule} delay={0.16}>
                <span className={s.ruleNum}>03</span>
                <p>
                  <strong>El gato saluda a todos.</strong> Es de la suerte, no de adorno.
                </p>
              </Reveal>
              <Reveal as="li" className={s.rule} delay={0.24}>
                <span className={s.ruleNum}>04</span>
                <p>
                  <strong>Más rollo, menos drama.</strong> Viniste a comer rico, no a sufrir.
                </p>
              </Reveal>
            </ol>
          </div>
        </div>
        <TornEdge color="var(--rollito-red)" seed={19} flip />
      </section>

      <section className={`wrap ${s.zine}`} aria-labelledby="zine-title">
        <div className={s.zineText}>
          <SectionHead folio="01" title="La carta es un fanzine" kana="ジン" scribble="aloz flito" id="zine-title">
            Papel rosa, semitonos, dragones, garabatos y la R cambiada por L. Nuestra carta se lee como revista y se
            come como antojo. Este sitio está hecho con el mismo papel.
          </SectionHead>
          <Link to="/carta" className="btn">
            Leer la carta <ArrowIcon />
          </Link>
        </div>
        <div className={s.zinePages}>
          <Reveal className={`${s.page} ${s.pageA}`} rotate={-4}>
            <img src={import.meta.env.BASE_URL + 'images/carta-entradas.jpg'} alt="Página de la carta impresa: entradas y gohan, en papel rosa con dragones" loading="lazy" width="692" height="947" />
          </Reveal>
          <Reveal className={`${s.page} ${s.pageB}`} rotate={3} delay={0.1}>
            <img src={import.meta.env.BASE_URL + 'images/carta-postres.jpg'} alt="Página de la carta impresa: bebidas y postres con el logo de Rollito Urban" loading="lazy" width="760" height="880" />
          </Reveal>
        </div>
      </section>

      <section className={`wrap ${s.gallerySec}`} aria-labelledby="galeria-title">
        <SectionHead folio="02" title="Así se ve la casa" kana="ギャラリー" scribble="pásale" id="galeria-title">
          Faroles rojos, madera, ladrillo, neón y mesas llenas. Toca una foto para verla grande.
        </SectionHead>
        <ul className={s.gallery}>
          {gallery.map((g, i) => (
            <Reveal as="li" key={g.src} delay={(i % 4) * 0.05} className={s.gItem}>
              <button type="button" className={s.gBtn} onClick={() => setOpen(i)} aria-label={`Ver foto: ${g.cap}`}>
                <img src={g.src} alt={g.alt} loading="lazy" width={g.w} height={g.h} />
                <span className={s.gCap}>{g.cap}</span>
              </button>
            </Reveal>
          ))}
        </ul>
        <p className={s.igNote}>
          Las fotos de la casa salen de nuestro Instagram{' '}
          <a href="https://www.instagram.com/rollitourbanleon/" target="_blank" rel="noreferrer">
            @rollitourbanleon
          </a>
          . Etiquétanos y a lo mejor sales aquí.
        </p>
      </section>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            className={s.lightbox}
            role="dialog"
            aria-modal="true"
            aria-label={gallery[open].cap}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setOpen(null)
              if (e.key === 'ArrowRight') setOpen((o) => (o + 1) % gallery.length)
              if (e.key === 'ArrowLeft') setOpen((o) => (o - 1 + gallery.length) % gallery.length)
            }}
          >
            <motion.figure
              key={open}
              initial={{ scale: 0.92, rotate: -2 }}
              animate={{ scale: 1, rotate: 0 }}
              className={s.lbFig}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={gallery[open].src} alt={gallery[open].alt} />
              <figcaption>{gallery[open].cap}</figcaption>
            </motion.figure>
            <button type="button" className={s.lbClose} autoFocus onClick={() => setOpen(null)}>
              Cerrar
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </Page>
  )
}
