// Íconos dibujados a mano, trazo grueso y ligeramente chueco (no librería).
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round' }

export const BagIcon = (p) => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" {...p}>
    <path {...base} d="M4.5 8.2 L19.6 7.8 L18.4 20.3 L5.8 20.6 Z" />
    <path {...base} d="M8.6 9.5 C8.4 5.4 9.9 3.4 12.1 3.4 C14.4 3.4 15.6 5.3 15.4 9.4" />
  </svg>
)
export const ChatIcon = (p) => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" {...p}>
    <path {...base} d="M4 18.8 L5.4 15.1 C3.2 11.2 5.6 4.4 12.2 4.3 C18.6 4.4 20.6 10.8 18 14.8 C15.6 18.4 10.6 19 7.9 17.6 Z" />
    <path {...base} d="M9.2 9.2 C9.6 11.6 11.4 13.6 14.4 14.2" />
  </svg>
)
export const CameraIcon = (p) => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" {...p}>
    <rect {...base} x="3.6" y="3.8" width="16.8" height="16.4" rx="5" transform="rotate(-2 12 12)" />
    <circle {...base} cx="12" cy="12.2" r="3.9" />
    <circle cx="17.1" cy="7.1" r="1.2" fill="currentColor" />
  </svg>
)
export const PinIcon = (p) => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" {...p}>
    <path {...base} d="M12 21 C7.5 15.6 5.4 12.4 5.6 9.3 C5.8 5.6 8.6 3.2 12.1 3.3 C15.7 3.4 18.4 6 18.3 9.4 C18.2 12.5 16.2 15.6 12 21 Z" />
    <circle {...base} cx="12" cy="9.4" r="2.4" />
  </svg>
)
export const ClockIcon = (p) => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" {...p}>
    <path {...base} d="M12 3.4 C17 3.5 20.7 7.2 20.6 12.1 C20.5 17 16.8 20.6 11.9 20.6 C7 20.5 3.4 16.8 3.5 11.9 C3.6 7.3 7.2 3.4 12 3.4 Z" />
    <path {...base} d="M12 7.4 V12.3 L15.4 14.3" />
  </svg>
)
export const ArrowIcon = (p) => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" {...p}>
    <path {...base} d="M4 12.4 C9 12 14 11.8 19.4 12" />
    <path {...base} d="M13.6 6.4 L19.6 12 L13.8 17.8" />
  </svg>
)
export const PlusIcon = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" {...p}>
    <path {...base} strokeWidth="3" d="M12 4.6 V19.4 M4.6 12.2 H19.4" />
  </svg>
)
export const MinusIcon = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" {...p}>
    <path {...base} strokeWidth="3" d="M4.6 12.2 H19.4" />
  </svg>
)
export const StarBurst = ({ className, label }) => (
  <svg className={className} viewBox="0 0 120 120" aria-hidden={label ? undefined : 'true'} role={label ? 'img' : undefined} aria-label={label}>
    <path
      d="M60 4 L70 40 L106 22 L84 54 L116 66 L80 74 L92 112 L62 86 L36 116 L40 78 L4 72 L36 54 L14 22 L50 38 Z"
      fill="var(--sticker)"
      stroke="var(--ink)"
      strokeWidth="3"
      strokeLinejoin="round"
    />
  </svg>
)
