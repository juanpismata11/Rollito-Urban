import { motion } from 'framer-motion'
import useTitle from '../hooks/useTitle.js'

// En móvil sin rotación: evita que la hoja se salga de lado durante la transición.
const tilt = typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches ? 0.6 : 0

// Pilar 4: la página entra como hoja de fanzine que se endereza.
export default function Page({ title, children, className }) {
  useTitle(title)
  return (
    <motion.main
      id="contenido"
      className={className}
      initial={{ opacity: 0, y: 24, rotate: tilt }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      exit={{ opacity: 0, y: -12, transition: { duration: 0.18 } }}
      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
      style={{ transformOrigin: '50% 0%' }}
    >
      {children}
    </motion.main>
  )
}
