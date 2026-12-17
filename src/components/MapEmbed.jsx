import { useEffect, useState } from 'react'

// Escritorio: mapa de Google embebido.
// Celular: tarjeta de ubicación (dibujo de calles + pin) con botones para abrir
// Google Maps o Waze. En el celular la gente abre la app de mapas de todos modos,
// y así evitamos que el iframe de Google se dibuje mal.
const MOBILE = '(max-width: 767px)'

function useMobile() {
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.matchMedia(MOBILE).matches)
  useEffect(() => {
    const mq = window.matchMedia(MOBILE)
    const on = () => setM(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return m
}

function queryFrom(src) {
  try {
    return new URL(src).searchParams.get('q') || ''
  } catch {
    return ''
  }
}

// Estilo Rollito: papel rosa de fanzine, calles en tinta, pin rojo con contorno,
// caja con borde grueso y sombra dura, botones rojo y sticker amarillo.
const calles = encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220' viewBox='0 0 220 220'>
    <rect width='220' height='220' fill='#f9c9dc'/>
    <g fill='#18131a' opacity='.09'><circle cx='6' cy='6' r='2'/><circle cx='20' cy='20' r='2'/><circle cx='34' cy='6' r='2'/><circle cx='48' cy='20' r='2'/></g>
    <g fill='#fce3ec' stroke='#18131a' stroke-opacity='.18' stroke-width='2'><rect x='12' y='12' width='64' height='48'/><rect x='96' y='12' width='50' height='48'/><rect x='166' y='12' width='42' height='80'/><rect x='12' y='80' width='64' height='54'/><rect x='96' y='80' width='50' height='30'/><rect x='12' y='154' width='38' height='54'/><rect x='70' y='154' width='76' height='54'/><rect x='166' y='112' width='42' height='96'/></g>
    <path d='M-10 146 L230 112' stroke='#18131a' stroke-width='14'/>
    <path d='M-10 146 L230 112' stroke='#ffd400' stroke-width='3' stroke-dasharray='10 8'/>
  </svg>`
)

function Pin() {
  return (
    <svg width="48" height="60" viewBox="0 0 48 60" aria-hidden="true">
      <path d="M26 6C15 6 7 14 7 25c0 14 19 33 19 33s19-19 19-33C45 14 37 6 26 6z" fill="#18131a" />
      <path d="M22 2C11 2 3 10 3 21c0 14 19 33 19 33s19-19 19-33C41 10 33 2 22 2z" fill="#e3262e" stroke="#18131a" strokeWidth="3" />
      <circle cx="22" cy="21" r="7" fill="#ffd400" stroke="#18131a" strokeWidth="2.5" />
    </svg>
  )
}

const btn = {
  minHeight: 48,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  border: '3px solid #18131a',
  boxShadow: '3px 3px 0 #18131a',
  fontFamily: 'var(--f-display)',
  fontSize: 17,
  letterSpacing: '0.04em',
  textTransform: 'uppercase',
  textDecoration: 'none',
  padding: '0 14px',
  color: '#18131a',
}

function LocationCard({ q, title, className, style }) {
  const gmaps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
  const waze = `https://waze.com/ul?q=${encodeURIComponent(q)}&navigate=yes`
  return (
    <div
      className={className}
      role="group"
      aria-label={title || 'Ubicación'}
      style={{
        ...style,
        position: 'relative',
        width: '100%',
        height: '100%',
        minHeight: 300,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        overflow: 'hidden',
        background: `#f9c9dc url("data:image/svg+xml,${calles}") center / 220px 220px repeat`,
        color: '#18131a',
      }}
    >
      <div style={{ position: 'absolute', left: '50%', top: '36%', transform: 'translate(-50%, -100%) rotate(-6deg)' }}>
        <Pin />
      </div>
      <div style={{ position: 'absolute', left: 12, top: 12, background: '#ffd400', border: '2px solid #18131a', padding: '2px 10px', fontFamily: 'var(--f-marker)', fontSize: 15, transform: 'rotate(-3deg)' }}>
        aquí andamos
      </div>
      <div style={{ position: 'relative', margin: 12, padding: 14, background: '#fffaf6', border: '3px solid #18131a', boxShadow: '5px 5px 0 #18131a' }}>
        <p style={{ margin: '0 0 12px', fontFamily: 'var(--f-body)', fontSize: 15, lineHeight: 1.35, fontWeight: 700 }}>{q}</p>
        <div style={{ display: 'flex', gap: 10 }}>
          <a href={gmaps} target="_blank" rel="noopener noreferrer" style={{ ...btn, flex: 1, background: '#e3262e', color: '#fffaf6' }}>
            Abrir en Maps
          </a>
          <a href={waze} target="_blank" rel="noopener noreferrer" style={{ ...btn, background: '#ffd400' }}>
            Waze
          </a>
        </div>
      </div>
    </div>
  )
}

export default function MapEmbed({ src, title, className, style, ...rest }) {
  const mobile = useMobile()
  const q = queryFrom(src)
  if (mobile && q) return <LocationCard q={q} title={title} className={className} style={style} />
  return <iframe title={title} src={src} className={className} style={style} {...rest} />
}
