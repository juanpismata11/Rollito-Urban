import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Page from '../components/Page.jsx'
import SectionHead from '../components/SectionHead.jsx'
import { PlusIcon, ArrowIcon } from '../components/Icons.jsx'
import { categories, fmt } from '../data/menu.js'
import { useOrder } from '../hooks/OrderContext.jsx'
import s from './Menu.module.css'

const norm = (t = '') => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

function AddButton({ id, name }) {
  const { add, lines } = useOrder()
  const [ok, setOk] = useState(false)
  useEffect(() => {
    if (!ok) return
    const t = setTimeout(() => setOk(false), 1000)
    return () => clearTimeout(t)
  }, [ok])
  const qty = lines[id] || 0
  return (
    <button
      type="button"
      className={`${s.add} ${ok ? s.addOk : ''}`}
      onClick={() => {
        add(id)
        setOk(true)
      }}
      aria-label={`Agregar ${name} al pedido${qty ? ` (llevas ${qty})` : ''}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {ok ? (
          <motion.span key="ok" initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }}>
            ¡Va!
          </motion.span>
        ) : (
          <motion.span key="plus" initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }} className={s.addInner}>
            <PlusIcon />
            {qty > 0 && <span className={s.qty}>{qty}</span>}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  )
}

export default function Menu() {
  const [q, setQ] = useState('')
  const [active, setActive] = useState(categories[0].id)
  const { hash } = useLocation()
  const { count, total } = useOrder()

  // Saltar a categoría desde otro lado (/carta#ramen)
  useEffect(() => {
    if (!hash) return
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 350)
    return () => clearTimeout(t)
  }, [hash])

  // Resaltar la categoría visible
  useEffect(() => {
    const els = categories.map((c) => document.getElementById(c.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [q])

  useEffect(() => {
    const tab = document.getElementById(`tab-${active}`)
    const bar = tab?.parentElement
    if (tab && bar && bar.scrollWidth > bar.clientWidth) {
      bar.scrollTo({ left: tab.offsetLeft - bar.clientWidth / 2 + tab.offsetWidth / 2, behavior: 'smooth' })
    }
  }, [active])

  const filtered = useMemo(() => {
    const n = norm(q.trim())
    if (!n) return categories
    return categories
      .map((c) => {
        if (c.styles) {
          const hit = norm(c.name).includes(n) || c.styles.some((st) => norm(st.name).includes(n) || Object.keys(st.prices).some((p) => norm(p).includes(n)))
          return hit ? c : null
        }
        const items = c.items.filter((i) => norm(`${i.name} ${i.desc || ''} ${c.name}`).includes(n))
        return items.length ? { ...c, items } : null
      })
      .filter(Boolean)
  }, [q])

  return (
    <Page title="Carta">
      <section className={`wrap ${s.intro}`}>
        <p className={s.issue}>
          <span className="kana" aria-hidden="true">メニュー</span> Carta · Edición León
        </p>
        <h1 className={s.h1}>
          La carta<span>.</span>
        </h1>
        <p className={s.lede}>
          Todo lo que sale de nuestra cocina, como viene en la carta impresa (pero con la R en su lugar). Toca{' '}
          <span className={s.inlinePlus} aria-hidden="true">+</span> para ir armando tu pedido para llevar.
        </p>
        <label className={s.search}>
          <span className="visually-hidden">Buscar en la carta</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Busca: camarón, Takis, ramen…"
            autoComplete="off"
          />
        </label>
      </section>

      <nav className={s.tabs} aria-label="Categorías de la carta">
        <div className={s.tabsInner}>
          {filtered.map((c) => (
            <a
              key={c.id}
              id={`tab-${c.id}`}
              href={`#${c.id}`}
              className={`${s.tab} ${active === c.id ? s.tabActive : ''}`}
              aria-current={active === c.id ? 'true' : undefined}
              onClick={(e) => {
                e.preventDefault()
                document.getElementById(c.id)?.scrollIntoView({ behavior: 'smooth' })
                history.replaceState(null, '', `#${c.id}`)
              }}
            >
              {c.name}
            </a>
          ))}
        </div>
      </nav>

      <div className={`wrap ${s.body}`}>
        {filtered.length === 0 && (
          <p className={s.empty}>
            <span className="marker">Nada con “{q}”.</span> Prueba con otra palabra… o pide un Munich, nunca falla.
          </p>
        )}

        {filtered.map((c, ci) => (
          <section key={c.id} id={c.id} className={s.cat} aria-labelledby={`h-${c.id}`}>
            <SectionHead
              folio={String(categories.indexOf(categories.find((x) => x.id === c.id)) + 1).padStart(2, '0')}
              title={c.name}
              kana={c.kana}
              scribble={c.scribble}
              id={`h-${c.id}`}
            >
              {c.note}
            </SectionHead>

            {c.styles ? (
              <div className={s.makiGrid}>
                {c.styles.map((st) => (
                  <div key={st.id} className={s.makiCard}>
                    <h3 className={s.makiName}>{st.name}.</h3>
                    <ul>
                      {Object.entries(st.prices).map(([prot, price]) => {
                        const id = `${st.id}-${prot.toLowerCase()}`
                        return (
                          <li key={prot} className={s.makiRow}>
                            <span>{prot}</span>
                            <span className={s.leader} aria-hidden="true" />
                            <span className={s.price}>{fmt(price)}</span>
                            <AddButton id={id} name={`${st.name} de ${prot.toLowerCase()}`} />
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <div className={`${s.items} ${ci % 2 ? s.itemsAlt : ''}`}>
                <ul className={s.list}>
                  {c.items.map((i) => (
                    <li key={i.id} className={s.item}>
                      <div className={s.itemMain}>
                        <h3 className={s.itemName}>
                          {i.name}
                          {i.unit && <small> · {i.unit}</small>}
                          {i.tag && <span className={s.tag}>{i.tag}</span>}
                        </h3>
                        {i.desc && <p className={s.desc}>{i.desc}</p>}
                        {i.options && <p className={s.options}>Proteína: {i.options.join(' / ')}</p>}
                      </div>
                      <span className={s.price}>
                        {fmt(i.price)}
                        {i.ejemplo && <abbr title="Precio por confirmar" className={s.flag}>*</abbr>}
                      </span>
                      <AddButton id={i.id} name={i.name} />
                    </li>
                  ))}
                </ul>
                {c.items.some((i) => i.img) && (
                  <figure className={s.catPhoto}>
                    {(() => {
                      const p = c.items.find((i) => i.img)
                      return (
                        <>
                          <img src={p.img} alt={`${p.name}: ${p.desc}`} loading="lazy" />
                          <figcaption>{p.name}</figcaption>
                        </>
                      )
                    })()}
                  </figure>
                )}
              </div>
            )}
          </section>
        ))}

        <p className={s.footnote}>
          * Precio por confirmar. Los precios pueden cambiar sin aviso; el ticket manda. Si tienes alguna alergia,
          avísale a quien te atienda.
        </p>
      </div>

      {count > 0 && (
        <div className={s.dock}>
          <span>
            {count} {count === 1 ? 'platillo' : 'platillos'} · <strong>${total}</strong>
          </span>
          <Link to="/pide" className="btn btn--yellow">
            Terminar pedido <ArrowIcon />
          </Link>
        </div>
      )}
    </Page>
  )
}
