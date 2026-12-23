import type { Lang, Text } from '../shared/i18n'

export const seo = {
  title: {
    en: 'Tallow & Tine, barber shop in Orrin Falls: haircuts $32',
    es: 'Tallow & Tine, barbería en Orrin Falls: cortes a $32',
  },
  description: {
    en: 'Haircuts, skin fades, beard trims and hot towel shaves in Orrin Falls. See every price, pick a barber and ask for a time, Tuesday to Saturday.',
    es: 'Cortes, degradados, barba y afeitado con toalla caliente en Orrin Falls. Mira todos los precios, elige barbero y pide tu cita, de martes a sábado.',
  },
}

export const shop = {
  name: 'Tallow & Tine',
  street: '48 Tanner Row',
  town: 'Orrin Falls, Illinois',
  phone: '(217) 555-0148',
  phoneHref: 'tel:+12175550148',
  email: 'hello@tallowandtine.example.com',
}

export const ui = {
  skip: { en: 'Skip to content', es: 'Ir al contenido' },
  home: { en: 'Tallow & Tine, top of page', es: 'Tallow & Tine, inicio de la página' },
  nav: { en: 'Main', es: 'Principal' },
  back: { en: 'Scroll photos back', es: 'Ver fotos anteriores' },
  next: { en: 'Scroll photos forward', es: 'Ver más fotos' },
}

export const nav: { href: string; label: Text }[] = [
  { href: '#prices', label: { en: 'Prices', es: 'Precios' } },
  { href: '#barbers', label: { en: 'Barbers', es: 'Barberos' } },
  { href: '#gallery', label: { en: 'Gallery', es: 'Fotos' } },
  { href: '#hours', label: { en: 'Hours', es: 'Horario' } },
  { href: '#book', label: { en: 'Book', es: 'Citas' } },
]

/** `em` is the width of the line in Anton, so each line can be sized to fill its column. */
export const hero = {
  lines: [
    { text: { en: 'A $32 cut', es: 'Corte de $32' }, em: { en: 3.75, es: 5.07 } },
    { text: { en: 'in 40 minutes', es: 'en 40 minutos' }, em: { en: 5.4, es: 5.66 } },
  ] as { text: Text; em: Record<Lang, number> }[],
  about: {
    en: 'Three chairs on Tanner Row, open Tuesday to Saturday. Walk in and wait your turn, or ask for a time and skip the wait.',
    es: 'Tres sillas en Tanner Row, de martes a sábado. Llega y espera tu turno, o pide tu cita y no esperes.',
  },
  book: { en: 'Ask for a time', es: 'Pide tu cita' },
  call: { en: `Call ${shop.phone}`, es: `Llama al ${shop.phone}` },
  alt: {
    en: 'Clippers cleaning up the neckline of a haircut, seen from behind',
    es: 'Una máquina perfila la nuca de un corte, visto desde atrás',
  },
}

export interface Service {
  id: string
  name: Text
  about: Text
  price: number
  minutes: number
}

export const prices = {
  title: { en: 'Prices', es: 'Precios' },
  intro: {
    en: 'What you see is what you pay, whichever barber you pick. Cash or card.',
    es: 'Lo que ves es lo que pagas, con cualquiera de los barberos. Efectivo o tarjeta.',
  },
  minutes: { en: 'min', es: 'min' },
  smallTitle: { en: 'Quick stops', es: 'Rápidos' },
}

export const services: Service[] = [
  {
    id: 'haircut',
    name: { en: 'Haircut', es: 'Corte' },
    about: {
      en: 'Clippers, shears or both. Neck shaved, hair washed out before you go.',
      es: 'Con máquina, tijera o las dos. Incluye nuca afeitada y lavado al final.',
    },
    price: 32,
    minutes: 40,
  },
  {
    id: 'fade',
    name: { en: 'Skin fade', es: 'Degradado' },
    about: {
      en: 'Down to the skin with a foil shaver. Low, mid or high.',
      es: 'Hasta la piel, con rasuradora. Bajo, medio o alto.',
    },
    price: 38,
    minutes: 50,
  },
  {
    id: 'combo',
    name: { en: 'Haircut + beard', es: 'Corte + barba' },
    about: {
      en: 'Both in one sitting. $4 less than paying for them apart.',
      es: 'Los dos en una sola cita. Pagas $4 menos que por separado.',
    },
    price: 48,
    minutes: 60,
  },
  {
    id: 'shave',
    name: { en: 'Hot towel shave', es: 'Afeitado clásico' },
    about: {
      en: 'Two hot towels, straight razor, cold towel to finish.',
      es: 'Dos toallas calientes, navaja y una toalla fría para terminar.',
    },
    price: 36,
    minutes: 40,
  },
  {
    id: 'kids',
    name: { en: 'Kids’ cut', es: 'Corte de niño' },
    about: {
      en: 'Age 12 and under. Booster seat ready, and breaks are fine.',
      es: 'Hasta los 12 años. Tenemos asiento elevado y paramos las veces que haga falta.',
    },
    price: 24,
    minutes: 30,
  },
]

export const quick: Service[] = [
  {
    id: 'beard',
    name: { en: 'Beard trim', es: 'Barba' },
    about: { en: 'Shaped, lined and oiled.', es: 'Recorte, perfilado y aceite.' },
    price: 20,
    minutes: 20,
  },
  {
    id: 'buzz',
    name: { en: 'Buzz cut', es: 'Rapado' },
    about: { en: 'One guard all over.', es: 'Un solo número en toda la cabeza.' },
    price: 22,
    minutes: 20,
  },
  {
    id: 'lineup',
    name: { en: 'Line-up', es: 'Perfilado' },
    about: { en: 'Forehead, temples and neck.', es: 'Frente, sienes y nuca.' },
    price: 15,
    minutes: 15,
  },
]

/** Days use the numbers from Date.getDay(): 0 is Sunday. */
export const openDays = [2, 3, 4, 5, 6]

export const dayShort: Record<number, Text> = {
  2: { en: 'Tue', es: 'Mar' },
  3: { en: 'Wed', es: 'Mié' },
  4: { en: 'Thu', es: 'Jue' },
  5: { en: 'Fri', es: 'Vie' },
  6: { en: 'Sat', es: 'Sáb' },
}

export interface Barber {
  id: 'odell' | 'marisol' | 'teo'
  name: string
  about: Text
  days: number[]
  /** Reads after "Works" / "Trabaja". */
  when: Text
  whenShort: Text
}

export const barbersText = {
  title: { en: 'Who cuts', es: 'Quién corta' },
  intro: {
    en: 'All three do everything on the list. This is what each one is asked for most.',
    es: 'Los tres hacen todo lo de la lista. Esto es lo que más le piden a cada uno.',
  },
  works: { en: 'Works', es: 'Trabaja' },
}

export const barbers: Barber[] = [
  {
    id: 'odell',
    name: 'Odell',
    about: {
      en: 'Skin fades, line-ups and tight curls. Bring a photo and he’ll tell you straight if it suits your hairline.',
      es: 'Degradados, perfilados y rizo cerrado. Tráele una foto y te dirá con franqueza si te queda.',
    },
    days: [2, 3, 4, 5],
    when: { en: 'Tuesday to Friday', es: 'de martes a viernes' },
    whenShort: { en: 'Tue to Fri', es: 'mar. a vie.' },
  },
  {
    id: 'marisol',
    name: 'Marisol',
    about: {
      en: 'Shear work: longer hair, layers, cowlicks that won’t lie down. She’ll show you how to style it at home.',
      es: 'Tijera: pelo largo, capas y remolinos rebeldes. Te enseña a peinarte en casa.',
    },
    days: [3, 4, 5, 6],
    when: { en: 'Wednesday to Saturday', es: 'de miércoles a sábado' },
    whenShort: { en: 'Wed to Sat', es: 'mié. a sáb.' },
  },
  {
    id: 'teo',
    name: 'Teo',
    about: {
      en: 'Beards and razor shaves, and the one kids sit still for. He asks how your beard grows before he touches it.',
      es: 'Barbas y afeitado con navaja, y el que logra que los niños se queden quietos. Primero pregunta cómo te crece la barba.',
    },
    days: [2, 4, 5, 6],
    when: { en: 'Tuesday, Thursday, Friday and Saturday', es: 'martes, jueves, viernes y sábado' },
    whenShort: { en: 'Tue, Thu, Fri, Sat', es: 'mar., jue., vie. y sáb.' },
  },
]

export const gallery = {
  title: { en: 'At the chair', es: 'En la silla' },
  region: { en: 'Photo gallery, scrolls sideways', es: 'Galería de fotos, se desliza hacia los lados' },
  note: {
    en: 'Stock photos, here and at the top of the page, used for this sample. They don’t show a real Tallow & Tine shop, barber or customer.',
    es: 'Fotos de archivo, aquí y al inicio de la página, usadas para esta muestra. No muestran un local, un barbero ni un cliente real de Tallow & Tine.',
  },
}

export const photos: { file: string; w: number; h: number; alt: Text }[] = [
  {
    file: 'fade',
    w: 900,
    h: 1200,
    alt: {
      en: 'Clippers blending a short fade above the ear, seen from behind',
      es: 'Una máquina difumina un degradado corto sobre la oreja, visto desde atrás',
    },
  },
  {
    file: 'chair',
    w: 900,
    h: 1200,
    alt: {
      en: 'Black leather barber chair on a checkered floor',
      es: 'Silla de barbero de cuero negro sobre un piso a cuadros',
    },
  },
  {
    file: 'shears',
    w: 1200,
    h: 800,
    alt: {
      en: 'Two pairs of shears, a razor and a clipper guard on a wooden counter',
      es: 'Dos tijeras, una navaja y un peine de máquina sobre un mostrador de madera',
    },
  },
  {
    file: 'comb',
    w: 900,
    h: 1200,
    alt: {
      en: 'Gloved hands cutting over a white comb',
      es: 'Manos con guantes cortan el pelo sobre un peine blanco',
    },
  },
  {
    file: 'back',
    w: 900,
    h: 1080,
    alt: {
      en: 'A buzz cut with a clean neckline, seen from behind',
      es: 'Un rapado con la nuca bien perfilada, visto desde atrás',
    },
  },
  {
    file: 'towel',
    w: 900,
    h: 1125,
    alt: {
      en: 'Striped towel over the arm of a barber chair',
      es: 'Toalla a rayas sobre el brazo de una silla de barbero',
    },
  },
  {
    file: 'style',
    w: 900,
    h: 1125,
    alt: {
      en: 'Hands parting and combing longer dark hair from behind',
      es: 'Unas manos separan y peinan una melena oscura desde atrás',
    },
  },
]

export const hours = {
  title: { en: 'Hours', es: 'Horario' },
  rows: [
    { days: { en: 'Tue to Fri', es: 'Mar a vie' }, time: { en: '10 to 7', es: '10 a 7' } },
    { days: { en: 'Saturday', es: 'Sábado' }, time: { en: '9 to 5', es: '9 a 5' } },
    { days: { en: 'Sun, Mon', es: 'Dom, lun' }, time: { en: 'Closed', es: 'Cerrado' } },
  ] as { days: Text; time: Text }[],
  last: {
    en: 'The last haircut starts an hour before we close.',
    es: 'El último corte empieza una hora antes de cerrar.',
  },
  whereTitle: { en: 'Where', es: 'Dónde' },
  where: {
    en: 'Between the laundromat and the hardware store. Park for free in the lot behind the building; the back door is open too.',
    es: 'Entre la lavandería y la ferretería. Hay estacionamiento gratis detrás del edificio, y también puedes entrar por atrás.',
  },
}

export const booking = {
  title: { en: 'Ask for a time', es: 'Pide tu cita' },
  intro: {
    en: 'Tell us when you’d like to come in. We’ll call you back to confirm, so it isn’t booked until you hear from us.',
    es: 'Dinos cuándo quieres venir. Te llamamos para confirmar; la cita queda lista cuando hablemos contigo.',
  },
  same: {
    en: 'Coming today? Calling is faster:',
    es: '¿Vienes hoy? Es más rápido llamar:',
  },
  submit: { en: 'Send request', es: 'Enviar solicitud' },
  name: { en: 'Your name', es: 'Tu nombre' },
  phone: { en: 'Phone', es: 'Teléfono' },
  service: { en: 'Service', es: 'Servicio' },
  barber: { en: 'Barber', es: 'Barbero' },
  anyone: { en: 'No preference', es: 'Sin preferencia' },
  date: { en: 'Date', es: 'Fecha' },
  dateHint: { en: 'Tuesday to Saturday', es: 'De martes a sábado' },
  time: { en: 'Preferred time', es: 'Hora preferida' },
  timeHint: { en: 'Saturdays from 9 to 4', es: 'Los sábados, de 9 a 4' },
  closed: {
    en: 'We’re closed Sundays and Mondays. Pick a day from Tuesday to Saturday.',
    es: 'Cerramos domingos y lunes. Elige un día de martes a sábado.',
  },
  notIn: (barber: Barber): Text => ({
    en: `${barber.name} is off that day. ${barber.name} works ${barber.when.en}. Change the date or the barber.`,
    es: `${barber.name} no trabaja ese día. Trabaja ${barber.when.es}. Cambia la fecha o el barbero.`,
  }),
  timeWeekday: {
    en: 'Tuesday to Friday we start at 10. Pick a time from 10 a.m. to 6 p.m.',
    es: 'De martes a viernes empezamos a las 10. Elige entre las 10 a. m. y las 6 p. m.',
  },
  timeSaturday: {
    en: 'On Saturdays the last start is 4 p.m. Pick a time from 9 a.m. to 4 p.m.',
    es: 'Los sábados, la última cita es a las 4 p. m. Elige entre las 9 a. m. y las 4 p. m.',
  },
  timePast: {
    en: 'That time has already passed today. Pick a later one, or another day.',
    es: 'Esa hora ya pasó. Elige una más tarde u otro día.',
  },
}

export const footer = {
  line: { en: 'Barber shop', es: 'Barbería' },
  again: { en: 'Back to top', es: 'Volver arriba' },
}
