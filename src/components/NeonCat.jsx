import { motion } from 'framer-motion'
import styles from './NeonCat.module.css'

// Maneki-neko de neón dibujado a mano (Pilar 2). La pata saluda.
export default function NeonCat({ size = 260, className = '', wave = true, title = 'Gato de la suerte en neón rosa' }) {
  return (
    <svg
      className={`${styles.cat} ${className}`}
      viewBox="0 0 200 240"
      width={size}
      height={size * 1.2}
      role="img"
      aria-label={title}
    >
      <g className={styles.tube}>
        <path d="M50 96 C47 72 51 52 58 36 L77 61 C92 55 108 55 123 61 L142 36 C149 52 153 72 150 96 C150 126 128 141 100 141 C72 141 50 126 50 96 Z" />
        <path d="M74 93 q8 -9 16 0 M110 93 q8 -9 16 0" />
        <path d="M95 104 q5 5 10 0 M100 107 v6 M90 115 q10 8 20 0" />
        <path d="M58 106 l-17 -4 M58 113 l-17 3 M142 106 l17 -4 M142 113 l17 3" />
        <path d="M64 133 C52 160 54 200 66 220 L134 220 C146 200 148 160 136 133" />
        <path d="M68 142 q32 15 64 0" />
        <circle cx="100" cy="155" r="6" />
        <ellipse cx="112" cy="190" rx="20" ry="13" />
        <path d="M104 190 h16" />
        <path d="M128 176 q10 6 4 18" />
      </g>
      <motion.g
        className={styles.tube}
        style={{ originX: '62px', originY: '150px' }}
        animate={wave ? { rotate: [0, -16, 0, -12, 0] } : undefined}
        transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 2.2, ease: 'easeInOut' }}
      >
        <path d="M64 150 C48 142 36 128 32 114" />
        <path d="M18 104 C16 88 26 80 33 80 C42 80 50 88 48 104 C46 114 22 116 18 104 Z" />
        <path d="M27 84 v7 M33 82 v8 M39 84 v7" />
      </motion.g>
    </svg>
  )
}
