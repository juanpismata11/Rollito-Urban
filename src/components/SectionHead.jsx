import styles from './SectionHead.module.css'

// Encabezado tipo carta: folio gigante, título con punto, katakana vertical y garabato.
export default function SectionHead({ folio, title, kana, scribble, as: Tag = 'h2', id, light = false, children }) {
  return (
    <header className={`${styles.head} ${light ? styles.light : ''}`}>
      {folio && <span className={styles.folio} aria-hidden="true">{folio}</span>}
      <div className={styles.titles}>
        <Tag className={styles.title} id={id}>
          {title}
          <span className={styles.dot}>.</span>
        </Tag>
        {scribble && <span className={`marker ${styles.scribble}`} aria-hidden="true">({scribble})</span>}
        {children && <div className={styles.lede}>{children}</div>}
      </div>
      {kana && <span className={`kana ${styles.kana}`} aria-hidden="true">{kana}</span>}
    </header>
  )
}
