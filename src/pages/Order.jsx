import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Page from '../components/Page.jsx'
import NeonCat from '../components/NeonCat.jsx'
import { PlusIcon, MinusIcon, ArrowIcon } from '../components/Icons.jsx'
import { allItems, fmt } from '../data/menu.js'
import { info } from '../data/info.js'
import { useOrder } from '../hooks/OrderContext.jsx'
import s from './Order.module.css'

const favorites = ['munich', 'takis', 'ramen-shoyu', 'takimeshi', 'oreo-fritas', 'calpi-sabor']

function slots() {
  const out = []
  for (let h = info.pickupWindow.open; h < info.pickupWindow.close; h++) {
    for (const m of [0, 30]) {
      const hh = h > 12 ? h - 12 : h
      out.push(`${hh}:${m ? '30' : '00'} ${h >= 12 ? 'pm' : 'am'}`)
    }
  }
  return out
}

const empty = { nombre: '', tel: '', sucursal: info.locations[0].id, hora: '', notas: '', pago: 'efectivo' }

export default function Order() {
  const { entries, total, count, add, dec, clear } = useOrder()
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(null)
  const formRef = useRef(null)
  const horas = useMemo(slots, [])

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const validate = () => {
    const er = {}
    if (count === 0) er.items = 'Tu bolsa está vacía. Agrega aunque sea un Calpi.'
    if (form.nombre.trim().length < 2) er.nombre = 'Sin tu nombre no sabemos a quién gritarle cuando esté listo.'
    const digits = form.tel.replace(/\D/g, '')
    if (digits.length !== 10) er.tel = 'Pon tu WhatsApp a 10 dígitos (ej. 477 123 4567).'
    if (!form.hora) er.hora = 'Elige a qué hora pasas por él.'
    return er
  }

  const submit = (e) => {
    e.preventDefault()
    const er = validate()
    setErrors(er)
    if (Object.keys(er).length) {
      const first = Object.keys(er)[0]
      const el = first === 'items' ? document.getElementById('bolsa') : formRef.current?.querySelector(`[name="${first}"]`)
      el?.focus?.()
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    // Solo front-end: no se envía nada.
    const folio = String(Math.floor(100 + Math.random() * 899))
    setDone({ folio, items: entries, total, ...form, loc: info.locations.find((l) => l.id === form.sucursal) })
    clear()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (done) {
    return (
      <Page title="¡Pedido recibido!">
        <section className={`wrap ${s.success}`} aria-live="polite">
          <div className={s.successText}>
            <NeonCat size={180} className={s.successCat} title="El gato de la suerte te saluda" />
            <h1 className={s.successTitle}>
              ¡Ya quedó, {done.nombre.split(' ')[0]}<span>!</span>
            </h1>
            <p className={s.successLede}>
              Tu pedido ya está en la barra. Te escribimos por WhatsApp al {done.tel} cuando esté listo. Llega a las{' '}
              <strong>{done.hora}</strong> a <strong>{done.loc.name}</strong> y di tu folio.
            </p>
            <p className={`marker ${s.successNote}`}>más rollo, menos drama</p>
            <div className={s.successCtas}>
              <Link to="/carta" className="btn btn--ghost">
                Volver a la carta
              </Link>
              <a href={done.loc.maps} target="_blank" rel="noreferrer" className="btn">
                Cómo llegar <ArrowIcon />
              </a>
            </div>
            <p className={s.demo}>Demo: este pedido no se envió a ningún lado.</p>
          </div>

          <motion.div
            className={s.ticket}
            initial={{ y: -60, opacity: 0, rotate: -4 }}
            animate={{ y: 0, opacity: 1, rotate: 2 }}
            transition={{ type: 'spring', stiffness: 160, damping: 16, delay: 0.2 }}
          >
            <p className={s.ticketHead}>
              ROLLITO URBAN <span className="kana">メキシコ</span>
            </p>
            <p className={s.ticketFolio}>
              Folio <strong>#{done.folio}</strong>
            </p>
            <p className={s.ticketMeta}>
              Para llevar · {done.hora} · {done.loc.name}
            </p>
            <ul>
              {done.items.map((i) => (
                <li key={i.id}>
                  <span>
                    {i.qty}× {i.name}
                  </span>
                  <span>{fmt(i.price * i.qty)}</span>
                </li>
              ))}
            </ul>
            {done.notas && <p className={s.ticketNotes}>Nota: {done.notas}</p>}
            <p className={s.ticketTotal}>
              <span>Total</span>
              <span>{fmt(done.total)}</span>
            </p>
            <p className={s.ticketPay}>Pago en sucursal · {done.pago === 'efectivo' ? 'Efectivo' : 'Tarjeta'}</p>
            <p className={s.ticketBye}>¡Gracias por el antojo!</p>
          </motion.div>
        </section>
      </Page>
    )
  }

  return (
    <Page title="Pide para llevar">
      <section className={`wrap ${s.intro}`}>
        <p className={s.steps} aria-hidden="true">
          <span>1 · Llena la bolsa</span>
          <span>2 · Dinos quién y cuándo</span>
          <span>3 · Pasa por él</span>
        </p>
        <h1 className={s.h1}>
          Pide pa’ llevar<span>.</span>
        </h1>
        <p className={s.lede}>Arma tu pedido, elige la hora y pásalo a recoger calientito. Pagas en sucursal, sin rollos.</p>
      </section>

      <div className={`wrap ${s.grid}`}>
        <section className={s.bag} aria-labelledby="bolsa-title">
          <h2 id="bolsa-title" className={s.h2}>
            Tu bolsa <span className="kana">バッグ</span>
          </h2>
          <div id="bolsa" tabIndex={-1} className={s.bagBox}>
            {count === 0 ? (
              <div className={s.emptyBag}>
                <p className="marker">Está vacía… por ahora.</p>
                <p>Agrega desde la carta o empieza con los que más salen:</p>
              </div>
            ) : (
              <ul className={s.lines}>
                <AnimatePresence initial={false}>
                  {entries.map((i) => (
                    <motion.li
                      key={i.id}
                      layout
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20, height: 0 }}
                      className={s.line}
                    >
                      <span className={s.lineName}>
                        {i.name}
                        <small>{i.category}</small>
                      </span>
                      <span className={s.stepper}>
                        <button type="button" onClick={() => dec(i.id)} aria-label={`Quitar uno de ${i.name}`}>
                          <MinusIcon />
                        </button>
                        <span aria-live="polite">{i.qty}</span>
                        <button type="button" onClick={() => add(i.id)} aria-label={`Agregar otro ${i.name}`}>
                          <PlusIcon />
                        </button>
                      </span>
                      <span className={s.linePrice}>{fmt(i.price * i.qty)}</span>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            )}

            <div className={s.quick}>
              {favorites.map((id) => (
                <button key={id} type="button" className={s.chip} onClick={() => add(id)}>
                  <PlusIcon /> {allItems[id].name} <span>{fmt(allItems[id].price)}</span>
                </button>
              ))}
            </div>
            <Link to="/carta" className={s.toMenu}>
              Ver la carta completa <ArrowIcon />
            </Link>

            <p className={s.total}>
              <span>Total</span>
              <strong>{fmt(total)}</strong>
            </p>
            {errors.items && (
              <p className={s.error} role="alert">
                {errors.items}
              </p>
            )}
          </div>
        </section>

        <form ref={formRef} className={s.form} onSubmit={submit} noValidate aria-labelledby="datos-title">
          <h2 id="datos-title" className={s.h2}>
            ¿Quién pasa? <span className="kana">おなまえ</span>
          </h2>

          <div className={s.field}>
            <label htmlFor="nombre">Tu nombre</label>
            <input id="nombre" name="nombre" value={form.nombre} onChange={set('nombre')} autoComplete="name" aria-invalid={!!errors.nombre} aria-describedby={errors.nombre ? 'e-nombre' : undefined} placeholder="Como te dicen en la barra" />
            {errors.nombre && <p id="e-nombre" className={s.error}>{errors.nombre}</p>}
          </div>

          <div className={s.field}>
            <label htmlFor="tel">WhatsApp</label>
            <input id="tel" name="tel" type="tel" inputMode="numeric" value={form.tel} onChange={set('tel')} autoComplete="tel-national" aria-invalid={!!errors.tel} aria-describedby={errors.tel ? 'e-tel' : 'h-tel'} placeholder="477 123 4567" />
            {errors.tel ? <p id="e-tel" className={s.error}>{errors.tel}</p> : <p id="h-tel" className={s.hint}>Ahí te avisamos cuando esté listo.</p>}
          </div>

          <fieldset className={s.field}>
            <legend>¿En cuál sucursal?</legend>
            <div className={s.radios}>
              {info.locations.map((l) => (
                <label key={l.id} className={`${s.radio} ${form.sucursal === l.id ? s.radioOn : ''}`}>
                  <input type="radio" name="sucursal" value={l.id} checked={form.sucursal === l.id} onChange={set('sucursal')} />
                  <strong>{l.name}</strong>
                  <small>{l.address}</small>
                </label>
              ))}
            </div>
          </fieldset>

          <div className={s.field}>
            <label htmlFor="hora">Hora para recoger</label>
            <select id="hora" name="hora" value={form.hora} onChange={set('hora')} aria-invalid={!!errors.hora} aria-describedby={errors.hora ? 'e-hora' : undefined}>
              <option value="">Elige una hora</option>
              {horas.map((h) => (
                <option key={h} value={h}>{h}</option>
              ))}
            </select>
            {errors.hora && <p id="e-hora" className={s.error}>{errors.hora}</p>}
          </div>

          <fieldset className={s.field}>
            <legend>¿Cómo pagas?</legend>
            <div className={s.radios}>
              {[
                ['efectivo', 'Efectivo'],
                ['tarjeta', 'Tarjeta'],
              ].map(([v, t]) => (
                <label key={v} className={`${s.radio} ${s.radioSmall} ${form.pago === v ? s.radioOn : ''}`}>
                  <input type="radio" name="pago" value={v} checked={form.pago === v} onChange={set('pago')} />
                  <strong>{t}</strong>
                  <small>en sucursal</small>
                </label>
              ))}
            </div>
          </fieldset>

          <div className={s.field}>
            <label htmlFor="notas">Notas para la cocina <span className={s.optional}>(opcional)</span></label>
            <textarea id="notas" name="notas" rows="3" value={form.notas} onChange={set('notas')} placeholder="Ramen con arrachera, Munich sin chiles toreados, salsa extra…" />
          </div>

          <button type="submit" className={`btn ${s.submit}`}>
            Mandar pedido {count > 0 && `· ${fmt(total)}`} <ArrowIcon />
          </button>
          <p className={s.hint}>No cobramos nada aquí: pagas al recoger.</p>
        </form>
      </div>
    </Page>
  )
}
