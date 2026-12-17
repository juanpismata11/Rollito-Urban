import styles from './Wordmark.module.css'

export default function Wordmark({ size = 'm', invert = false }) {
  return (
    <span className={`${styles.mark} ${styles[size]} ${invert ? styles.invert : ''}`} role="img" aria-label="Rollito Urban">
      <span className={styles.row} aria-hidden="true">ROLLITO</span>
      <span className={styles.row} aria-hidden="true">
        URBAN<span className={`kana ${styles.kana}`}>スシ</span>
      </span>
    </span>
  )
}
