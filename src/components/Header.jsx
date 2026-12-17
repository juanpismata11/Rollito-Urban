import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Wordmark from './Wordmark.jsx'
import { BagIcon } from './Icons.jsx'
import { useOrder } from '../hooks/OrderContext.jsx'
import styles from './Header.module.css'

const links = [
  { to: '/carta', label: 'Carta', kana: 'メニュー' },
  { to: '/la-casa', label: 'La casa', kana: 'ウチ' },
  { to: '/visitanos', label: 'Visítanos', kana: 'アクセス' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { count, bump } = useOrder()
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open])

  return (
    <header className={`${styles.bar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`wrap ${styles.inner}`}>
        <Link to="/" className={styles.logo} aria-label="Rollito Urban, ir al inicio">
          <Wordmark size="s" />
        </Link>

        <nav className={styles.nav} aria-label="Principal">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/pide" className={styles.bag} aria-label={`Tu pedido: ${count} ${count === 1 ? 'platillo' : 'platillos'}`}>
          <BagIcon />
          {count > 0 && (
          <motion.span
            key={bump}
            className={styles.count}
            initial={{ scale: bump ? 1.6 : 1 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 14 }}
          >
            {count}
          </motion.span>
          )}
        </Link>

        <button
          className={styles.burger}
          aria-expanded={open}
          aria-controls="menu-movil"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="visually-hidden">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
          <span className={styles.burgerLines} data-open={open} aria-hidden="true" />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu-movil"
            aria-label="Menú móvil"
            className={styles.sheet}
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ type: 'spring', stiffness: 300, damping: 34 }}
          >
            <ul>
              <li>
                <NavLink to="/" end className={styles.sheetLink}>
                  Inicio <span className="kana">ホーム</span>
                </NavLink>
              </li>
              {links.map((l, i) => (
                <motion.li
                  key={l.to}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i + 0.1 }}
                >
                  <NavLink to={l.to} className={styles.sheetLink}>
                    {l.label} <span className="kana">{l.kana}</span>
                  </NavLink>
                </motion.li>
              ))}
            </ul>
            <p className={`marker ${styles.sheetNote}`}>#másrollomenosdrama</p>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
