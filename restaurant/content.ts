import type { Field } from '../shared/form'
import type { Text } from '../shared/i18n'
import { checkDate, checkTime, timeOptions } from './hours'

export const seo: { title: Text; description: Text } = {
  title: {
    en: 'Mesa Mazorca | Mexican restaurant in Larkmere',
    es: 'Mesa Mazorca | Restaurante mexicano en Larkmere',
  },
  description: {
    en: 'Tacos on tortillas pressed to order, tamales, elote and pozole on Alder Street in Larkmere. See the menu with prices, hours and reservation requests.',
    es: 'Tacos en tortillas hechas al momento, tamales, elote y pozole en Alder Street, Larkmere. Consulta el menú con precios, el horario y pide tu mesa.',
  },
}

export const phone = { label: '(217) 555-0118', href: 'tel:+12175550118' }
export const email = 'hola@mesamazorca.example.com'
export const address = ['418 Alder Street', 'Larkmere, Illinois']

export const ui = {
  skip: { en: 'Skip to content', es: 'Ir al contenido' },
  home: { en: 'Mesa Mazorca, back to top', es: 'Mesa Mazorca, volver arriba' },
  nav: { en: 'Main', es: 'Principal' },
  menuNav: { en: 'Menu sections', es: 'Secciones del menú' },
  today: { en: 'today', es: 'hoy' },
  vegetarian: { en: 'Vegetarian.', es: 'Vegetariano.' },
} satisfies Record<string, Text>

export const nav: { href: string; label: Text }[] = [
  { href: '#menu', label: { en: 'Menu', es: 'Menú' } },
  { href: '#visit', label: { en: 'Hours & address', es: 'Horario y dirección' } },
  { href: '#reserve', label: { en: 'Reserve', es: 'Reservar' } },
]

export const hero = {
  /** The same words work in both languages. */
  words: ['Masa,', 'tortillas,', 'tamales,', 'elote.'],
  text: {
    en: 'We are a neighborhood Mexican kitchen, and corn is in nearly everything we make. Tortillas are pressed when you order.',
    es: 'Somos una cocina mexicana de barrio y casi todo lo que hacemos lleva maíz. Las tortillas se hacen cuando las pides.',
  },
  reserve: { en: 'Request a table', es: 'Pedir una mesa' },
  hours: {
    en: 'Open Tuesday to Sunday',
    es: 'Abierto de martes a domingo',
  },
} satisfies Record<string, Text | string[]>

export interface Dish {
  /** Dish names stay in Spanish in both languages. */
  name: string
  price: string
  about: Text
  veg?: boolean
}

export interface MenuSection {
  id: string
  title: Text
  note?: Text
  dishes: Dish[]
}

export const menuTitle: Text = { en: 'Menu', es: 'Menú' }

export const menu: MenuSection[] = [
  {
    id: 'antojitos',
    title: { en: 'Elote and small plates', es: 'Elote y antojitos' },
    dishes: [
      {
        name: 'Elote asado',
        price: '$6',
        veg: true,
        about: {
          en: 'Corn on the cob off the grill, with mayonnaise, cotija cheese, chile and lime.',
          es: 'Elote a la parrilla con mayonesa, queso cotija, chile y limón.',
        },
      },
      {
        name: 'Esquites',
        price: '$6',
        veg: true,
        about: {
          en: 'The same corn in a cup: kernels cooked with epazote, topped with mayonnaise, cotija and chile.',
          es: 'Granos de elote cocidos con epazote y servidos en vaso, con mayonesa, cotija y chile.',
        },
      },
      {
        name: 'Guacamole con totopos',
        price: '$11',
        veg: true,
        about: {
          en: 'Mashed to order. The chips are our own tortillas, cut and fried.',
          es: 'Machacado al momento. Los totopos salen de nuestras propias tortillas.',
        },
      },
      {
        name: 'Sopes de frijol',
        price: '$10',
        veg: true,
        about: {
          en: 'Three thick rounds of masa with pinched edges, black beans cooked in oil, lettuce, crema and queso fresco.',
          es: 'Tres sopes con frijoles negros refritos en aceite, lechuga, crema y queso fresco.',
        },
      },
      {
        name: 'Tetelas',
        price: '$10',
        veg: true,
        about: {
          en: 'Two blue-corn triangles folded around black beans and hoja santa, with salsa verde.',
          es: 'Dos triángulos de maíz azul rellenos de frijol negro y hoja santa, con salsa verde.',
        },
      },
      {
        name: 'Quesadilla de huitlacoche',
        price: '$12',
        veg: true,
        about: {
          en: 'Oaxaca cheese and huitlacoche, the dark, earthy corn fungus.',
          es: 'Con quesillo y huitlacoche guisado con cebolla y epazote.',
        },
      },
    ],
  },
  {
    id: 'tacos',
    title: { en: 'Tacos', es: 'Tacos' },
    note: { en: 'Three to an order, all on corn tortillas.', es: 'Tres por orden, todos en tortilla de maíz.' },
    dishes: [
      {
        name: 'Al pastor',
        price: '$14',
        about: {
          en: 'Pork in guajillo and achiote, with pineapple, onion and cilantro.',
          es: 'Puerco adobado con guajillo y achiote, piña, cebolla y cilantro.',
        },
      },
      {
        name: 'Carnitas',
        price: '$14',
        about: {
          en: 'Pork cooked slowly until the edges crisp, with salsa verde and onion.',
          es: 'Puerco a fuego lento, doradito de las orillas, con salsa verde y cebolla.',
        },
      },
      {
        name: 'Carne asada',
        price: '$15',
        about: {
          en: 'Grilled skirt steak with onion, cilantro and red salsa.',
          es: 'Arrachera a la parrilla con cebolla, cilantro y salsa roja.',
        },
      },
      {
        name: 'Pescado',
        price: '$15',
        about: {
          en: 'Battered white fish, cabbage, chipotle mayonnaise and lime.',
          es: 'Pescado blanco capeado, repollo, mayonesa de chipotle y limón.',
        },
      },
      {
        name: 'Rajas con crema',
        price: '$12',
        veg: true,
        about: {
          en: 'Strips of roasted poblano with corn, onion and crema.',
          es: 'Chile poblano asado con elote, cebolla y crema.',
        },
      },
    ],
  },
  {
    id: 'tamales',
    title: { en: 'Tamales', es: 'Tamales' },
    note: { en: 'Priced each.', es: 'Precio por pieza.' },
    dishes: [
      {
        name: 'Rojo de puerco',
        price: '$5',
        about: { en: 'Pork in red guajillo sauce.', es: 'Puerco en salsa roja de guajillo.' },
      },
      {
        name: 'Verde de pollo',
        price: '$5',
        about: { en: 'Chicken in tomatillo sauce.', es: 'Pollo en salsa verde de tomatillo.' },
      },
      {
        name: 'Rajas con queso',
        price: '$5',
        veg: true,
        about: {
          en: 'Poblano and melted cheese. The masa is beaten with butter, not lard.',
          es: 'Chile poblano y queso. La masa va batida con mantequilla, no con manteca.',
        },
      },
      {
        name: 'Oaxaqueño de mole',
        price: '$7',
        about: {
          en: 'Chicken in mole negro, wrapped in banana leaf. Larger than the others.',
          es: 'Pollo en mole negro, envuelto en hoja de plátano. Más grande que los demás.',
        },
      },
      {
        name: 'De elote',
        price: '$5',
        veg: true,
        about: {
          en: 'Fresh sweet corn, ground and steamed in its own husk, with crema.',
          es: 'Elote tierno molido y cocido al vapor en su propia hoja, con crema.',
        },
      },
    ],
  },
  {
    id: 'platos',
    title: { en: 'Main plates', es: 'Platos fuertes' },
    dishes: [
      {
        name: 'Pozole rojo',
        price: '$17',
        about: {
          en: 'Hominy and pork in guajillo broth, with cabbage, radish, oregano and tostadas on the side.',
          es: 'Maíz pozolero y puerco en caldo de guajillo, con repollo, rábano, orégano y tostadas.',
        },
      },
      {
        name: 'Mole poblano con pollo',
        price: '$21',
        about: {
          en: 'Chicken leg and thigh in mole, with red rice and a stack of tortillas.',
          es: 'Pierna y muslo en mole, con arroz rojo y tortillas.',
        },
      },
      {
        name: 'Enchiladas verdes',
        price: '$16',
        about: {
          en: 'Chicken, salsa verde, crema, queso fresco and raw onion.',
          es: 'De pollo, con salsa verde, crema, queso fresco y cebolla.',
        },
      },
      {
        name: 'Enfrijoladas',
        price: '$14',
        veg: true,
        about: {
          en: 'Tortillas dipped in black bean sauce, filled with queso fresco, with crema and avocado.',
          es: 'Tortillas bañadas en salsa de frijol negro, rellenas de queso fresco, con crema y aguacate.',
        },
      },
    ],
  },
  {
    id: 'postres',
    title: { en: 'Desserts', es: 'Postres' },
    dishes: [
      {
        name: 'Pastel de elote',
        price: '$8',
        veg: true,
        about: {
          en: 'Moist fresh-corn cake with cajeta, a goat’s milk caramel.',
          es: 'Pan de elote húmedo con cajeta.',
        },
      },
      {
        name: 'Nicuatole',
        price: '$7',
        veg: true,
        about: {
          en: 'A soft-set Oaxacan pudding of masa, milk and cinnamon.',
          es: 'Postre oaxaqueño de masa, leche y canela, cuajado y suave.',
        },
      },
      {
        name: 'Arroz con leche',
        price: '$6',
        veg: true,
        about: {
          en: 'Rice pudding with cinnamon and raisins, served cold.',
          es: 'Con canela y pasas, servido frío.',
        },
      },
    ],
  },
  {
    id: 'bebidas',
    title: { en: 'Drinks', es: 'Bebidas' },
    dishes: [
      {
        name: 'Champurrado',
        price: '$5',
        about: {
          en: 'Hot chocolate thickened with masa.',
          es: 'Chocolate caliente espesado con masa.',
        },
      },
      {
        name: 'Tejuino',
        price: '$5',
        about: {
          en: 'Lightly fermented corn drink over ice, with lime and salt.',
          es: 'Bebida de maíz ligeramente fermentada, con hielo, limón y sal.',
        },
      },
      {
        name: 'Agua fresca',
        price: '$4',
        about: { en: 'Hibiscus, horchata or lime.', es: 'Jamaica, horchata o limón.' },
      },
      {
        name: 'Café de olla',
        price: '$4',
        about: { en: 'Coffee with cinnamon and piloncillo.', es: 'Con canela y piloncillo.' },
      },
    ],
  },
]

export const menuNote: Text = {
  en: 'Allergy, or a question about an ingredient? Ask us before you order.',
  es: '¿Tienes una alergia o una duda sobre algún ingrediente? Pregúntanos antes de pedir.',
}

export const photoAlt = {
  elotes: {
    en: 'Four ears of corn on a plate, covered in crumbled cheese, chile and cilantro',
    es: 'Cuatro elotes en un plato, cubiertos de queso desmoronado, chile y cilantro',
  },
  tacos: {
    en: 'Three beef tacos on corn tortillas with onion and cilantro',
    es: 'Tres tacos de res en tortilla de maíz con cebolla y cilantro',
  },
  comal: {
    en: 'A hand turning a corn tortilla on a clay comal',
    es: 'Una mano voltea una tortilla de maíz en un comal de barro',
  },
} satisfies Record<string, Text>

export const masa = {
  title: { en: 'The masa starts the night before', es: 'La masa empieza la noche anterior' },
  steps: [
    {
      en: 'In the evening we simmer dried corn with water and cal (food-grade lime), then leave it to soak overnight. That is nixtamal.',
      es: 'Por la noche cocemos el maíz seco con agua y cal, y lo dejamos reposar hasta el día siguiente. Eso es el nixtamal.',
    },
    {
      en: 'In the morning we rinse it and grind it into masa for the day’s tortillas, sopes and tamales.',
      es: 'Por la mañana lo enjuagamos y lo molemos: de ahí sale la masa para las tortillas, los sopes y los tamales del día.',
    },
    {
      en: 'When your order comes in, we press the tortillas and cook them on the comal.',
      es: 'Cuando llega tu orden, prensamos las tortillas y las echamos al comal.',
    },
  ],
} satisfies { title: Text; steps: Text[] }

export const stockNote: Text = {
  en: 'Stock photos used for this sample. They don’t show food by Mesa Mazorca. The restaurant, its address and its prices are invented.',
  es: 'Fotos de archivo usadas en esta muestra. No son platillos de Mesa Mazorca. El restaurante, su dirección y sus precios son inventados.',
}

export const visit = {
  title: { en: 'Hours and address', es: 'Horario y dirección' },
  directions: {
    en: 'We are on the corner of Alder and Third, across from the park. Free parking is behind the building; turn in from Third.',
    es: 'Estamos en la esquina de Alder y Third, frente al parque. Hay estacionamiento gratis atrás del local; se entra por Third.',
  },
  call: { en: 'Call us', es: 'Llámanos' },
  write: { en: 'Write to us', es: 'Escríbenos' },
  map: {
    en: 'Street sketch: Mesa Mazorca is on the corner of Alder Street and Third Street, across from the park, with parking behind it.',
    es: 'Croquis: Mesa Mazorca está en la esquina de Alder Street y Third Street, frente al parque, con estacionamiento atrás.',
  },
  park: { en: 'Park', es: 'Parque' },
  parking: { en: 'Parking', es: 'Estacionamiento' },
} satisfies Record<string, Text>

export const reserve = {
  title: { en: 'Request a table', es: 'Pide tu mesa' },
  text: {
    en: 'Tell us when and how many. We call or text you back to confirm; the table is yours once you hear from us.',
    es: 'Dinos cuándo vienen y cuántos son. Te llamamos o te escribimos para confirmar; la mesa queda apartada cuando te respondamos.',
  },
  walkIn: {
    en: 'No reservation? Come in anyway. We keep some tables for walk-ins.',
    es: '¿Sin reservación? Ven de todos modos: guardamos algunas mesas para quienes llegan sin avisar.',
  },
  submit: { en: 'Send request', es: 'Enviar solicitud' },
} satisfies Record<string, Text>

export const fields: Field[] = [
  { name: 'name', type: 'text', required: true, half: true, autocomplete: 'name', label: { en: 'Name', es: 'Nombre' } },
  { name: 'phone', type: 'tel', required: true, half: true, autocomplete: 'tel', label: { en: 'Phone', es: 'Teléfono' } },
  {
    name: 'date',
    type: 'date',
    required: true,
    half: true,
    label: { en: 'Date', es: 'Fecha' },
    hint: { en: 'Closed on Mondays.', es: 'Los lunes cerramos.' },
    check: checkDate,
  },
  {
    name: 'time',
    type: 'select',
    required: true,
    half: true,
    label: { en: 'Time', es: 'Hora' },
    hint: { en: 'Last table is one hour before we close.', es: 'La última mesa es una hora antes de cerrar.' },
    options: timeOptions,
    check: checkTime,
  },
  {
    name: 'party',
    type: 'number',
    required: true,
    min: 1,
    max: 10,
    label: { en: 'How many people?', es: '¿Cuántas personas?' },
    hint: { en: 'For more than 10, please call us.', es: 'Si son más de 10, mejor llámanos.' },
  },
  {
    name: 'note',
    type: 'textarea',
    label: { en: 'Anything we should know?', es: '¿Algo que debamos saber?' },
    hint: { en: 'A high chair, a birthday, a wheelchair.', es: 'Una silla para bebé, un cumpleaños, una silla de ruedas.' },
  },
]
