# Rollito Urban — sitio demo

Sitio de pitch para Rollito Urban (sushi & ramen, León, Gto.). Vite + React + react-router-dom + framer-motion, CSS escrito a mano.

```bash
npm install
npm run dev      # http://localhost:5105
npm run build    # genera dist/
npm run preview  # sirve dist/ en el puerto 5105
```

- Carta: `src/data/menu.js` · Contacto, horario, sucursales: `src/data/info.js` (lo marcado `EJEMPLO` hay que confirmarlo).
- Diseño: `DESIGN.md` · Guion de venta: `PITCH.md`.
- El pedido para llevar es solo front-end: no envía datos a ningún lado.
- Para producción en un host estático, configura el fallback de SPA a `index.html` (rutas `/carta`, `/pide`, etc.).
