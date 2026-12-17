import { Link, useLocation } from 'react-router-dom'
import { BagIcon } from './Icons.jsx'
import { useOrder } from '../hooks/OrderContext.jsx'
import styles from './MobileBar.module.css'

// CTA fija en móvil. El pedido solo se abre desde la bolsa (cuando hay algo en ella).
export default function MobileBar() {
  const { pathname } = useLocation()
  const { count, total } = useOrder()
  if (pathname === '/pide') return null
  if (count === 0) return null // sin botón "Ver la carta": la barra solo aparece cuando hay algo en la bolsa
  return (
    <div className={`${styles.bar} ${count === 0 ? styles.single : ''}`}>
      {count === 0 ? (
        <Link to="/carta" className={styles.main}>
          Ver la carta
        </Link>
      ) : (
        <>
          <Link to="/carta" className={styles.ghost}>Carta</Link>
          <Link to="/pide" className={styles.main} aria-label={`Ver tu pedido: ${count} ${count === 1 ? 'platillo' : 'platillos'}, ${total} pesos`}>
            <BagIcon />
            <span>
              Tu pedido · {count} · ${total}
            </span>
          </Link>
        </>
      )}
    </div>
  )
}
