import { useEffect } from 'react'

export default function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Rollito Urban León` : 'Rollito Urban — Sushi & Ramen en León'
  }, [title])
}
