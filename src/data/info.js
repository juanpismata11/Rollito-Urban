// Datos de contacto y ubicación.
// CONFIRMADO: Instagram @rollitourbanleon, lema #másrollomenosdrama,
// ficha de Google Maps "Rollito Urban" en C. Progreso 106, Centro (4.2★, 24 reseñas, $100–200 por persona).
// La bio de Instagram dice "Plaza Paseo Morelos, Local 14": confirmar si son dos sucursales o si una cambió.

export const info = {
  name: 'Rollito Urban',
  tagline: '#másrollomenosdrama',
  instagram: 'https://www.instagram.com/rollitourbanleon/',
  instagramHandle: '@rollitourbanleon',
  rating: { stars: 4.2, reviews: 24, price: '$100–200 por persona' },

  locations: [
    {
      id: 'centro',
      name: 'Centro',
      address: 'C. Progreso 106, Zona Centro',
      city: '37000 León de los Aldama, Gto.',
      maps: 'https://www.google.com/maps/search/?api=1&query=Rollito+Urban+Progreso+106+Leon+Guanajuato',
      embed: 'https://www.google.com/maps?q=Calle+Progreso+106,+Centro,+37000+Le%C3%B3n+de+los+Aldama,+Gto.&output=embed',
      source: 'Google Maps',
    },
    {
      id: 'paseo-morelos',
      name: 'Paseo Morelos',
      address: 'Plaza Paseo Morelos, Local 14',
      city: 'León, Gto.',
      maps: 'https://www.google.com/maps/search/?api=1&query=Plaza+Paseo+Morelos+Leon+Guanajuato',
      embed: 'https://www.google.com/maps?q=Plaza+Paseo+Morelos,+Le%C3%B3n,+Gto.&output=embed',
      source: 'Bio de Instagram',
    },
  ],

  // EJEMPLO — confirmar con el negocio
  phoneDisplay: '477 000 0000',
  // EJEMPLO — confirmar con el negocio
  whatsapp: 'https://wa.me/524770000000',

  // EJEMPLO — confirmar con el negocio
  hours: [
    { days: 'Lunes', time: 'Cerrado' },
    { days: 'Martes a jueves', time: '1:00 pm – 10:00 pm' },
    { days: 'Viernes y sábado', time: '1:00 pm – 11:30 pm' },
    { days: 'Domingo', time: '1:00 pm – 9:00 pm' },
  ],
  // EJEMPLO — confirmar con el negocio
  pickupWindow: { open: 13, close: 22 },
}
