// Carta transcrita de las fotos de la carta impresa (Google Maps) y de las
// historias destacadas "COMIDA" de @rollitourbanleon.
// Los precios con `price` vienen de la carta fotografiada: confirmar que sigan vigentes.
// Los platillos marcados con `ejemplo: true` tienen precio o datos supuestos.
// EJEMPLO — confirmar con el negocio (precios de Chips Makis, Avocatun y Quesimeshi; páginas 5–7 de la carta no fotografiadas)

export const categories = [
  {
    id: 'especialidades',
    name: 'Especialidades',
    kana: 'スペシャル',
    scribble: 'las que piden todos',
    note: 'Todas a $139.',
    items: [
      { id: 'munich', name: 'Munich', price: 139, desc: 'Queso gouda gratinado por fuera; relleno de camarón empanizado, aguacate, chiles toreados y salsa chipotle.', tag: 'El favorito', img: import.meta.env.BASE_URL + 'images/maki-munich.jpg' },
      { id: 'tokio', name: 'Tokio', price: 139, desc: 'Empanizado; relleno de queso gouda, tocino, arrachera, aguacate y salsa chipotle.' },
      { id: 'boston', name: 'Boston', price: 139, desc: 'Envuelto en tocino frito; relleno de camarón capeado, arrachera, aguacate y salsa chipotle.' },
      { id: 'zaque', name: 'Zaque', price: 139, desc: 'Envuelto en salmón; relleno de queso crema, pepino, aguacate y tampico.' },
      { id: 'eby', name: 'Eby', price: 139, desc: 'Envuelto en camarón; relleno de queso crema, pepino, aguacate y tampico.' },
      { id: 'avocatun', name: 'Avocatun', price: 139, ejemplo: true, desc: 'Envuelto en aguacate, coronado con atún y salmón fresco, cebollín y poro frito.', img: import.meta.env.BASE_URL + 'images/maki-avocatun.jpg' },
    ],
  },
  {
    id: 'chips-makis',
    name: 'Chips Makis',
    kana: 'チップス',
    scribble: 'sí, con Takis',
    note: 'Makis envueltos en tu botana favorita.',
    items: [
      { id: 'doritos', name: 'Doritos', price: 139, ejemplo: true, desc: 'Envuelto en Doritos Nachos, relleno de aguacate y camarón; por fuera tampico, esquite y chile jalapeño.' },
      { id: 'chips-jalapeno', name: 'Chips Jalapeño', price: 139, ejemplo: true, desc: 'Envuelto en Chips Jalapeño, relleno de cangrejo empanizado, queso crema y aguacate; por fuera tampico serrano.' },
      { id: 'chips-fuego', name: 'Chips Fuego', price: 139, ejemplo: true, desc: 'Relleno de camarón y aguacate; por fuera tampico, sriracha y cebollín.' },
      { id: 'takis', name: 'Takis', price: 139, ejemplo: true, desc: 'Envuelto en Takis Fuego, relleno de salmón y aguacate; por fuera tampico y salsa chipotle.', tag: 'Pica rico', img: import.meta.env.BASE_URL + 'images/chips-maki-takis.jpg' },
      { id: 'ruffles', name: 'Ruffles', price: 139, ejemplo: true, desc: 'Envuelto en Ruffles, relleno de pastor con piña; por fuera tampico serrano y queso crema.', img: import.meta.env.BASE_URL + 'images/maki-ruffles.jpg' },
    ],
  },
  {
    id: 'makis',
    name: 'Makis tradicionales',
    kana: 'マキ',
    scribble: '10 piezas, sin show',
    note: '10 piezas. Elige estilo y proteína.',
    grid: true,
    styles: [
      { id: 'california', name: 'California', prices: { Vegetariano: 69, Camarón: 85, Cangrejo: 85, Salmón: 89, Pulpo: 95, Atún: 95 } },
      { id: 'aguacatito', name: 'Aguacatito', prices: { Vegetariano: 80, Camarón: 89, Cangrejo: 89, Salmón: 95, Pulpo: 99, Atún: 99 } },
      { id: 'quesito', name: 'Quesito', prices: { Vegetariano: 80, Camarón: 89, Cangrejo: 89, Salmón: 95, Pulpo: 99, Atún: 99 } },
    ],
  },
  {
    id: 'ramen',
    name: 'Ramen',
    kana: 'ラーメン',
    scribble: 'pa’l frío leonés',
    note: '$145 · Elige proteína: cerdo, pollo o arrachera.',
    items: [
      { id: 'ramen-shoyu', name: 'Shoyu', price: 145, desc: 'Caldo de pollo con toque de pescado y cerdo, con vegetales, huevo y alga.', img: import.meta.env.BASE_URL + 'images/ramen-shoyu.jpg', options: ['Cerdo', 'Pollo', 'Arrachera'] },
      { id: 'ramen-miso', name: 'Miso', price: 145, desc: 'Caldo de pollo y cerdo con pasta miso, con vegetales, huevo y alga.', options: ['Cerdo', 'Pollo', 'Arrachera'] },
    ],
  },
  {
    id: 'yakimeshi',
    name: 'Yakimeshi',
    kana: 'ヤキメシ',
    scribble: 'aloz flito',
    note: 'Arroz frito al wok.',
    items: [
      { id: 'yaki-vegetales', name: 'Vegetales', price: 65, desc: 'Arroz frito con verduras y huevo.' },
      { id: 'yaki-tampico', name: 'Tampico', price: 75, desc: 'Arroz frito con verduras y huevo, servido con tampico.' },
      { id: 'yaki-mixto', name: 'Mixto', price: 85, desc: 'Arroz frito con verduras, huevo, res, pollo y camarón.' },
      { id: 'takimeshi', name: 'Takimeshi', price: 115, desc: 'Arroz mixto con tampico, aguacate, chipotle y Takis Fuego.', tag: 'Invento de la casa' },
      { id: 'yaki-rollito', name: 'Rollito', price: 99, desc: 'Arroz mixto con tampico, aguacate, queso crema y chipotle.' },
      { id: 'quesimeshi', name: 'Quesimeshi', price: 129, ejemplo: true, desc: 'Arroz de verduras con kushiages de queso gouda, pollo, camarón empanizado y queso crema.', img: import.meta.env.BASE_URL + 'images/quesimeshi.jpg' },
    ],
  },
  {
    id: 'sushi-bowls',
    name: 'Sushi Bowls',
    kana: 'ボール',
    scribble: 'bolas, pues',
    note: 'Bolas de arroz rellenas y empanizadas.',
    items: [
      { id: 'bowl-vegetariana', name: 'Vegetariana', price: 85, desc: 'Rellena de aguacate, pepino y queso crema.' },
      { id: 'bowl-rollito', name: 'Rollito', price: 95, desc: 'Rellena de camarón, cangrejo, aguacate y queso crema.', img: import.meta.env.BASE_URL + 'images/sushi-bowl.jpg' },
      { id: 'bowl-mar-tierra', name: 'Mar y Tierra', price: 115, desc: 'Rellena de camarón, arrachera, aguacate y queso crema.' },
      { id: 'bowl-texana', name: 'Texana', price: 119, desc: 'Rellena de arrachera, tocino, queso crema, aguacate, cebolla y chips jalapeño.' },
    ],
  },
  {
    id: 'entradas',
    name: 'Entradas',
    kana: 'スターター',
    scribble: 'entladas',
    items: [
      { id: 'kushi-gouda', name: 'Kushiage de queso gouda', price: 39, unit: 'pieza', desc: 'Queso gouda empanizado y frito.', img: import.meta.env.BASE_URL + 'images/kushiage-queso.jpg' },
      { id: 'kushi-gouda-3', name: 'Gouda golden', price: 99, unit: '3 piezas', desc: 'Tres kushiages de gouda.' },
      { id: 'kushi-crema', name: 'Kushiage de queso crema', price: 39, unit: 'pieza', desc: 'Queso crema empanizado y frito.' },
      { id: 'kushi-crema-3', name: 'Queso crema golden', price: 99, unit: '3 piezas', desc: 'Tres kushiages de queso crema.' },
      { id: 'kushi-camaron', name: 'Camarón con queso crema', price: 45, unit: 'pieza', desc: 'Camarón y queso crema, empanizados.' },
      { id: 'kushi-camaron-3', name: 'Camarón con queso crema', price: 125, unit: '3 piezas', desc: 'La versión para compartir (o no).' },
      { id: 'edamames', name: 'Edamames', price: 69, desc: 'Frijol de soya asado y sazonado.' },
    ],
  },
  {
    id: 'gohan',
    name: 'Gohan',
    kana: 'ゴハン',
    scribble: 'aloz al vapol',
    items: [
      { id: 'gohan', name: 'Gohan', price: 55, desc: 'Arroz al vapor.' },
      { id: 'gohan-tampico', name: 'Gohan Tampico', price: 69, desc: 'Arroz al vapor servido con tampico.' },
      { id: 'gohan-mixto', name: 'Gohan Mixto', price: 75, desc: 'Arroz al vapor con pollo, res y camarón.' },
      { id: 'gohan-especial', name: 'Gohan Especial', price: 95, desc: 'Arroz al vapor mixto con queso crema, aguacate, tampico y salsa chipotle.' },
    ],
  },
  {
    id: 'bebidas',
    name: 'Bebidas',
    kana: 'ドリンク',
    scribble: 'calpi, obvio',
    items: [
      { id: 'refresco', name: 'Refresco', price: 39 },
      { id: 'limonada', name: 'Limonada', price: 39 },
      { id: 'naranjada', name: 'Naranjada', price: 39 },
      { id: 'agua', name: 'Agua de sabor', price: 39 },
      { id: 'calpi', name: 'Calpi natural', price: 40, desc: 'La bebida de yogurt japonesa.' },
      { id: 'calpi-sabor', name: 'Calpi de sabor', price: 45 },
    ],
  },
  {
    id: 'postres',
    name: 'Postres',
    kana: 'デザート',
    scribble: 'postles',
    items: [
      { id: 'tempura-helado', name: 'Tempura helado', price: 79, desc: 'Helado de vainilla capeado y frito.' },
      { id: 'oreo-fritas', name: 'Oreo fritas', price: 85, desc: 'Galletas Oreo capeadas y fritas, con helado de vainilla.' },
      { id: 'volcan', name: 'Volcán de chocolate', price: 89, desc: 'Calientito, con nieve de vainilla.' },
    ],
  },
]

// Índice plano para el pedido (incluye combinaciones de makis tradicionales)
export const allItems = (() => {
  const map = {}
  for (const c of categories) {
    if (c.items) for (const i of c.items) map[i.id] = { ...i, category: c.name }
    if (c.styles)
      for (const s of c.styles)
        for (const [prot, price] of Object.entries(s.prices)) {
          const id = `${s.id}-${prot.toLowerCase()}`
          map[id] = { id, name: `${s.name} de ${prot.toLowerCase()}`, price, category: c.name }
        }
  }
  return map
})()

export const fmt = (n) => `$${n}`
