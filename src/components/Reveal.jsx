import { motion } from 'framer-motion'

export default function Reveal({ children, delay = 0, y = 28, rotate = 0, as = 'div', className, style }) {
  const M = motion[as]
  return (
    <M
      className={className}
      style={style}
      initial={{ opacity: 0, y, rotate: rotate ? rotate * 2 : 0 }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ type: 'spring', stiffness: 260, damping: 26, delay }}
    >
      {children}
    </M>
  )
}
