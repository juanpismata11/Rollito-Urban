import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { allItems } from '../data/menu.js'

const OrderCtx = createContext(null)
const KEY = 'rollito-pedido'

export function OrderProvider({ children }) {
  const [lines, setLines] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem(KEY)) || {}
    } catch {
      return {}
    }
  })
  const [bump, setBump] = useState(0)

  useEffect(() => {
    try {
      sessionStorage.setItem(KEY, JSON.stringify(lines))
    } catch {
      /* modo privado: no pasa nada */
    }
  }, [lines])

  const api = useMemo(() => {
    const entries = Object.entries(lines).filter(([id, q]) => q > 0 && allItems[id])
    const count = entries.reduce((n, [, q]) => n + q, 0)
    const total = entries.reduce((n, [id, q]) => n + allItems[id].price * q, 0)
    return {
      lines,
      entries: entries.map(([id, qty]) => ({ ...allItems[id], qty })),
      count,
      total,
      bump,
      add: (id) => {
        setLines((l) => ({ ...l, [id]: (l[id] || 0) + 1 }))
        setBump((b) => b + 1)
      },
      dec: (id) =>
        setLines((l) => {
          const q = (l[id] || 0) - 1
          const next = { ...l }
          if (q <= 0) delete next[id]
          else next[id] = q
          return next
        }),
      clear: () => setLines({}),
    }
  }, [lines, bump])

  return <OrderCtx.Provider value={api}>{children}</OrderCtx.Provider>
}

export const useOrder = () => useContext(OrderCtx)
