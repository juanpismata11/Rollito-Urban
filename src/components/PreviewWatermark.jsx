import { SHOW_PREVIEW } from '../config.js'
import styles from './PreviewWatermark.module.css'

const rows = Array.from({ length: 14 })
const words = Array.from({ length: 8 })

// Cada PREVIEW lleva la firma del estudio debajo.
function Marca() {
  return (
    <span style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', lineHeight: 1 }}>
      PREVIEW
      <span style={{ fontSize: '0.32em', letterSpacing: '0.28em', fontWeight: 700, marginTop: '0.4em' }}>JP Studio</span>
    </span>
  )
}

export default function PreviewWatermark() {
  if (!SHOW_PREVIEW) return null
  return (
    <div className={styles.layer} aria-hidden="true">
      <div className={styles.grid}>
        {rows.map((_, r) => (
          <div key={r} className={styles.row} style={{ marginLeft: r % 2 ? '-120px' : '0' }}>
            {words.map((_, w) => (
              <Marca key={w} />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
