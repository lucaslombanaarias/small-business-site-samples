import type { Field } from '../shared/form'
import type { Text } from '../shared/i18n'
import autumnBed from './photos/autumn-bed.avif'
import autumnBedS from './photos/autumn-bed-s.avif'
import brickPath from './photos/brick-path.avif'
import brickPathS from './photos/brick-path-s.avif'
import dryStoneWall from './photos/dry-stone-wall.avif'
import dryStoneWallS from './photos/dry-stone-wall-s.avif'
import gardenPath from './photos/garden-path.avif'
import gardenPathS from './photos/garden-path-s.avif'
import gravelPatio from './photos/gravel-patio.avif'
import gravelPatioS from './photos/gravel-patio-s.avif'
import hedge from './photos/hedge.avif'
import hedgeS from './photos/hedge-s.avif'
import hero from './photos/gravel-path-hero.avif'
import heroS from './photos/gravel-path-hero-s.avif'
import lawnHedges from './photos/lawn-hedges.avif'
import lawnHedgesS from './photos/lawn-hedges-s.avif'
import leafRake from './photos/leaf-rake.avif'
import leafRakeS from './photos/leaf-rake-s.avif'
import stoneCircle from './photos/stone-circle.avif'
import stoneCircleS from './photos/stone-circle-s.avif'

export interface Photo {
  large: string
  small: string
  width: number
  height: number
  alt: Text
}

export const business = {
  name: 'Marlbrook Yard Co.',
  phone: '(217) 555-0163',
  phoneHref: 'tel:+12175550163',
  email: 'hello@marlbrook.example.com',
  street: '27 Cobblefern Lane, Marlbrook',
}

export const seo = {
  title: {
    en: 'Marlbrook Yard Co. | Landscaping and yard care',
    es: 'Marlbrook Yard Co. | Jardinería y cuidado del césped',
  },
  description: {
    en: 'Lawn care, pruning, planting, patios, stone walls and leaf cleanup in Marlbrook and seven nearby towns. See starting prices and what your yard needs each month.',
    es: 'Césped, poda, siembra, patios, muros de piedra y recolección de hojas en Marlbrook y siete pueblos cercanos. Consulta los precios y qué necesita tu jardín cada mes.',
  },
}

export const ui = {
  skip: { en: 'Skip to content', es: 'Ir al contenido' },
  navLabel: { en: 'Main', es: 'Principal' },
  includes: { en: 'Included', es: 'Incluye' },
  season: { en: 'Best season', es: 'Mejor época' },
  visit: { en: 'Time on site', es: 'Duración' },
  price: { en: 'Starting price', es: 'Precio inicial' },
}

export const nav: { href: string; label: Text }[] = [
  { href: '#services', label: { en: 'Services', es: 'Servicios' } },
  { href: '#calendar', label: { en: 'Calendar', es: 'Calendario' } },
  { href: '#gallery', label: { en: 'Gallery', es: 'Galería' } },
  { href: '#area', label: { en: 'Area', es: 'Zona' } },
  { href: '#quote', label: { en: 'Quote', es: 'Cotizar' } },
]

export const intro = {
  title: { en: 'What your yard needs, and when to do it', es: 'Lo que tu jardín necesita, y cuándo hacerlo' },
  lead: {
    en: 'We mow, prune, plant and build with stone in Marlbrook and seven towns around it. Most jobs have a right month. Start there.',
    es: 'Cortamos el césped, podamos, sembramos y construimos con piedra en Marlbrook y siete pueblos vecinos. Casi cada trabajo tiene su mes. Empieza por ahí.',
  },
  quote: { en: 'Request a quote', es: 'Pide una cotización' },
  calendar: { en: 'See the full calendar', es: 'Ver el calendario completo' },
  photo: {
    large: hero,
    small: heroS,
    width: 1760,
    height: 1100,
    alt: {
      en: 'Wide gravel path between beds of tall grasses, seen through an arch of climbing plants',
      es: 'Sendero ancho de grava entre canteros de pastos altos, visto a través de un arco de enredaderas',
    },
  } satisfies Photo,
}

export type JobId = 'lawn' | 'pruning' | 'planting' | 'paths' | 'walls' | 'leaves'

export interface Service {
  id: JobId
  name: Text
  short: Text
  about: Text
  includes: Text[]
  season: Text
  visit: Text
  price: Text
  /** January to December. 2 is the best time, 1 is possible, 0 is not advised. */
  months: number[]
}

export const servicesHead = {
  title: { en: 'Six jobs we do, and what each one takes', es: 'Seis trabajos que hacemos y lo que lleva cada uno' },
  text: {
    en: 'Prices are for a small yard with easy access. You get a fixed price in writing before we start.',
    es: 'Los precios son para un jardín pequeño y de fácil acceso. Recibes un precio fijo por escrito antes de empezar.',
  },
}

export const services: Service[] = [
  {
    id: 'lawn',
    name: { en: 'Weekly lawn care', es: 'Cuidado semanal del césped' },
    short: { en: 'Lawn care', es: 'Césped' },
    about: {
      en: 'The same crew on the same day each week. We leave the grass a little long in summer so the roots stay shaded.',
      es: 'El mismo equipo, el mismo día de cada semana. En verano dejamos el césped un poco más alto para que las raíces tengan sombra.',
    },
    includes: [
      { en: 'Mowing and trimming', es: 'Corte y repaso de orillas' },
      { en: 'Edges along walks and beds', es: 'Bordes definidos junto a caminos y canteros' },
      { en: 'Clippings blown off paving', es: 'Limpieza de los restos sobre el pavimento' },
    ],
    season: { en: 'April to October', es: 'De abril a octubre' },
    visit: { en: '30 to 60 minutes', es: 'De 30 a 60 minutos' },
    price: { en: '$45 a visit', es: '$45 por visita' },
    months: [0, 0, 1, 2, 2, 2, 2, 2, 2, 2, 1, 0],
  },
  {
    id: 'pruning',
    name: { en: 'Hedge and shrub pruning', es: 'Poda de setos y arbustos' },
    short: { en: 'Pruning', es: 'Poda' },
    about: {
      en: 'Summer shrubs are cut back in late winter. Hedges are trimmed after their first flush of growth. Spring bloomers wait until the flowers fade.',
      es: 'Los arbustos de verano se podan al final del invierno. Los setos, después de su primer brote. Los que florecen en primavera esperan a que caiga la flor.',
    },
    includes: [
      { en: 'Shaping by hand or power shears', es: 'Recorte con tijera de mano o cortasetos' },
      { en: 'Dead and crossing branches out', es: 'Retiro de ramas secas o cruzadas' },
      { en: 'Cuttings hauled away', es: 'Nos llevamos los restos' },
    ],
    season: { en: 'February, March, June and July', es: 'Febrero, marzo, junio y julio' },
    visit: { en: '2 to 5 hours', es: 'De 2 a 5 horas' },
    price: { en: '$180', es: '$180' },
    months: [1, 2, 2, 0, 1, 2, 2, 0, 0, 0, 0, 1],
  },
  {
    id: 'planting',
    name: { en: 'Planting beds and borders', es: 'Canteros y bordes' },
    short: { en: 'Planting', es: 'Siembra' },
    about: {
      en: 'We match plants to the light and soil you have, then set them at their full-grown spacing. A new bed looks sparse for its first year.',
      es: 'Elegimos plantas según la luz y la tierra que tienes, y dejamos el espacio que ocuparán ya crecidas. El primer año el cantero se ve algo vacío.',
    },
    includes: [
      { en: 'Planting plan for you to approve', es: 'Plan de siembra para que lo apruebes' },
      { en: 'Soil preparation and compost', es: 'Preparación de la tierra y composta' },
      { en: 'Plants, mulch and first watering', es: 'Plantas, mantillo y primer riego' },
    ],
    season: { en: 'April, May, September and October', es: 'Abril, mayo, septiembre y octubre' },
    visit: { en: '1 to 2 days', es: 'De 1 a 2 días' },
    price: { en: '$650', es: '$650' },
    months: [0, 0, 1, 2, 2, 1, 0, 0, 2, 2, 1, 0],
  },
  {
    id: 'paths',
    name: { en: 'Patios and paths', es: 'Patios y senderos' },
    short: { en: 'Patios and paths', es: 'Patios y senderos' },
    about: {
      en: 'Brick, pavers or gravel. Most of the work is underneath: a compacted base that drains, so the surface stays level.',
      es: 'De ladrillo, adoquín o grava. Lo más importante va debajo: una base compactada que drena para que la superficie no se hunda.',
    },
    includes: [
      { en: 'Digging out and hauling soil', es: 'Excavación y retiro de tierra' },
      { en: 'Compacted stone base', es: 'Base de piedra compactada' },
      { en: 'Edging, laying and joint sand', es: 'Borde, colocación y arena en las juntas' },
    ],
    season: { en: 'May to September', es: 'De mayo a septiembre' },
    visit: { en: '3 to 6 days', es: 'De 3 a 6 días' },
    price: { en: '$2,800', es: '$2,800' },
    months: [0, 0, 0, 1, 2, 2, 2, 2, 2, 1, 0, 0],
  },
  {
    id: 'walls',
    name: { en: 'Low stone walls', es: 'Muros bajos de piedra' },
    short: { en: 'Stone walls', es: 'Muros de piedra' },
    about: {
      en: 'Stacked walls up to three feet high, to hold a slope or raise a bed. Built without mortar, so water can pass through.',
      es: 'Muros de piedra apilada de hasta 3 pies (90 cm) para sostener una pendiente o elevar un cantero. Van sin mortero para que pase el agua.',
    },
    includes: [
      { en: 'Footing trench and gravel', es: 'Zanja de base con grava' },
      { en: 'Stone, delivered and sorted', es: 'Piedra entregada y clasificada' },
      { en: 'Drainage behind the wall', es: 'Drenaje detrás del muro' },
    ],
    season: { en: 'April to June, September and October', es: 'De abril a junio, septiembre y octubre' },
    visit: { en: '2 to 5 days', es: 'De 2 a 5 días' },
    price: { en: '$2,400', es: '$2,400' },
    months: [0, 0, 1, 2, 2, 2, 1, 1, 2, 2, 1, 0],
  },
  {
    id: 'leaves',
    name: { en: 'Fall leaf cleanup', es: 'Recolección de hojas en otoño' },
    short: { en: 'Leaf cleanup', es: 'Hojas de otoño' },
    about: {
      en: 'Two visits work better than one: the first when half the leaves are down, the second once the trees are bare.',
      es: 'Dos visitas funcionan mejor que una: la primera cuando ha caído la mitad de las hojas y la segunda cuando los árboles ya están sin hojas.',
    },
    includes: [
      { en: 'Lawn, beds and walks cleared', es: 'Césped, canteros y caminos despejados' },
      { en: 'Low gutters emptied by hand', es: 'Canaletas bajas vaciadas a mano' },
      { en: 'Leaves hauled off or composted', es: 'Retiro de hojas o composta en tu jardín' },
    ],
    season: { en: 'October and November', es: 'Octubre y noviembre' },
    visit: { en: '2 to 4 hours', es: 'De 2 a 4 horas' },
    price: { en: '$220 a visit', es: '$220 por visita' },
    months: [0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 1],
  },
]

export const lawnPhoto: Photo = {
  large: lawnHedges,
  small: lawnHedgesS,
  width: 1760,
  height: 704,
  alt: {
    en: 'Long mown lawn running between dark planting beds and clipped evergreen hedges',
    es: 'Césped largo y recién cortado entre canteros oscuros y setos perennes recortados',
  },
}

export const calendarHead = {
  title: { en: 'The yard, month by month', es: 'El jardín, mes a mes' },
  text: {
    en: 'Pick a month to see what to do yourself and what to book. Weather can move these dates by a week or two.',
    es: 'Elige un mes para ver qué puedes hacer tú y qué conviene reservar. El clima puede mover estas fechas una o dos semanas.',
  },
  inYard: { en: 'in the yard', es: 'en el jardín' },
  pick: { en: 'Choose a month', es: 'Elige un mes' },
  yours: { en: 'Do it yourself', es: 'Hazlo tú' },
  ours: { en: 'Best month for', es: 'Buen mes para' },
  alsoOurs: { en: 'Also possible', es: 'También se puede' },
  tableLabel: { en: 'Best months for each job', es: 'Mejores meses para cada trabajo' },
  job: { en: 'Job', es: 'Trabajo' },
  best: { en: 'Best time', es: 'Mejor momento' },
  possible: { en: 'Possible', es: 'Se puede' },
  no: { en: 'Not advised', es: 'No recomendado' },
}

export const months: { name: Text; short: Text; tip: Text }[] = [
  {
    name: { en: 'January', es: 'Enero' },
    short: { en: 'Jan', es: 'Ene' },
    tip: {
      en: 'Stay off frozen grass, which breaks underfoot. Walk the yard and note which shrubs have outgrown their spot.',
      es: 'No pises el césped congelado, porque se quiebra. Recorre el jardín y anota qué arbustos ya no caben en su lugar.',
    },
  },
  {
    name: { en: 'February', es: 'Febrero' },
    short: { en: 'Feb', es: 'Feb' },
    tip: {
      en: 'Cut ornamental grasses down to a few inches before new blades show. Have the mower blade sharpened.',
      es: 'Corta los pastos ornamentales a unos 10 cm del suelo antes de que salgan los brotes. Manda a afilar la cuchilla de la podadora.',
    },
  },
  {
    name: { en: 'March', es: 'Marzo' },
    short: { en: 'Mar', es: 'Mar' },
    tip: {
      en: 'Rake out dead grass and winter debris. Wait to work the soil until a handful crumbles instead of clumping.',
      es: 'Rastrilla el pasto seco y los restos del invierno. No trabajes la tierra hasta que un puñado se desmorone en la mano.',
    },
  },
  {
    name: { en: 'April', es: 'Abril' },
    short: { en: 'Apr', es: 'Abr' },
    tip: {
      en: 'Pull weeds now, while the roots are short. Divide crowded summer perennials and replant the pieces.',
      es: 'Arranca la maleza ahora, que tiene la raíz corta. Divide las plantas perennes de verano muy apretadas y vuelve a sembrarlas.',
    },
  },
  {
    name: { en: 'May', es: 'Mayo' },
    short: { en: 'May', es: 'May' },
    tip: {
      en: 'Spread two to three inches of mulch, and keep it off the stems. Plant tender annuals once the nights stay mild.',
      es: 'Pon de 5 a 8 cm de mantillo sin tocar los tallos. Siembra las flores delicadas cuando las noches ya sean templadas.',
    },
  },
  {
    name: { en: 'June', es: 'Junio' },
    short: { en: 'Jun', es: 'Jun' },
    tip: {
      en: 'Raise the mower to about three inches. Check hedges for nests before anyone trims them.',
      es: 'Sube la altura de corte a unos 8 cm. Revisa si hay nidos en los setos antes de recortarlos.',
    },
  },
  {
    name: { en: 'July', es: 'Julio' },
    short: { en: 'Jul', es: 'Jul' },
    tip: {
      en: 'Water deeply once or twice a week, early in the morning. A brown lawn is often resting, not dead.',
      es: 'Riega a fondo una o dos veces por semana, temprano en la mañana. Un césped café muchas veces está en reposo, no muerto.',
    },
  },
  {
    name: { en: 'August', es: 'Agosto' },
    short: { en: 'Aug', es: 'Ago' },
    tip: {
      en: 'Hold off on hard pruning, since new growth may not harden before frost. Choose plants for a fall bed.',
      es: 'Evita las podas fuertes: los brotes nuevos quizá no resistan la helada. Ve eligiendo plantas para un cantero de otoño.',
    },
  },
  {
    name: { en: 'September', es: 'Septiembre' },
    short: { en: 'Sep', es: 'Sep' },
    tip: {
      en: 'Reseed thin patches of lawn while the soil is warm. Keep the seed damp until it is up.',
      es: 'Resiembra las partes ralas del césped mientras la tierra sigue tibia. Mantén húmeda la semilla hasta que brote.',
    },
  },
  {
    name: { en: 'October', es: 'Octubre' },
    short: { en: 'Oct', es: 'Oct' },
    tip: {
      en: 'Plant spring bulbs about three times as deep as they are tall. Keep leaves from matting on the grass.',
      es: 'Siembra bulbos de primavera a una profundidad de tres veces su altura. No dejes que las hojas formen una capa sobre el césped.',
    },
  },
  {
    name: { en: 'November', es: 'Noviembre' },
    short: { en: 'Nov', es: 'Nov' },
    tip: {
      en: 'Drain hoses and shut off outdoor taps. Water new shrubs once more before the ground freezes.',
      es: 'Vacía las mangueras y cierra las llaves exteriores. Riega los arbustos nuevos una vez más antes de que se congele la tierra.',
    },
  },
  {
    name: { en: 'December', es: 'Diciembre' },
    short: { en: 'Dec', es: 'Dic' },
    tip: {
      en: 'Brush heavy snow off evergreens with an upward sweep. Leave seed heads standing for the birds.',
      es: 'Quita la nieve pesada de los arbustos perennes con una escoba, de abajo hacia arriba. Deja las flores secas con semilla para los pájaros.',
    },
  },
]

export const galleryHead = {
  title: { en: 'Project ideas', es: 'Ideas para tu proyecto' },
  text: {
    en: 'Paths, walls, hedges and beds to compare with your own yard. Tell us which one is closest to what you want.',
    es: 'Senderos, muros, setos y canteros para comparar con tu jardín. Dinos cuál se parece más a lo que quieres.',
  },
  note: {
    en: 'All photos on this page are stock, used for this sample site. They do not show work by Marlbrook Yard Co.',
    es: 'Todas las fotos de esta página son de archivo, usadas para esta muestra. No son trabajos de Marlbrook Yard Co.',
  },
}

export const gallery: { id: string; photo: Photo; caption: Text }[] = [
  {
    id: 'garden-path',
    photo: {
      large: gardenPath,
      small: gardenPathS,
      width: 1120,
      height: 746,
      alt: {
        en: 'Straight gravel path between flower borders, leading to a red door in a garden wall',
        es: 'Sendero recto de grava entre canteros de flores que lleva a una puerta roja en un muro',
      },
    },
    caption: { en: 'Gravel path with deep flower borders', es: 'Sendero de grava entre canteros anchos de flores' },
  },
  {
    id: 'brick-path',
    photo: {
      large: brickPath,
      small: brickPathS,
      width: 640,
      height: 956,
      alt: {
        en: 'Brick path in a woven pattern with lawn on one side and blue hydrangeas on the other',
        es: 'Sendero de ladrillo entrelazado con césped a un lado y hortensias azules al otro',
      },
    },
    caption: { en: 'Patterned brick path beside a lawn', es: 'Sendero de ladrillo junto al césped' },
  },
  {
    id: 'dry-stone-wall',
    photo: {
      large: dryStoneWall,
      small: dryStoneWallS,
      width: 960,
      height: 640,
      alt: {
        en: 'Stacked stone wall with pink climbing roses spilling over the top',
        es: 'Muro de piedra apilada con rosas trepadoras de color rosa en la parte de arriba',
      },
    },
    caption: { en: 'Stacked stone wall under climbing roses', es: 'Muro de piedra apilada con rosas trepadoras' },
  },
  {
    id: 'stone-circle',
    photo: {
      large: stoneCircle,
      small: stoneCircleS,
      width: 1040,
      height: 780,
      alt: {
        en: 'Round paved patio edged with upright granite blocks and low evergreen shrubs',
        es: 'Patio circular de adoquín rodeado de bloques de granito y arbustos bajos',
      },
    },
    caption: { en: 'Round patio edged with granite blocks', es: 'Patio circular con borde de granito' },
  },
  {
    id: 'autumn-bed',
    photo: {
      large: autumnBed,
      small: autumnBedS,
      width: 640,
      height: 956,
      alt: {
        en: 'Garden bed with tall grass and purple leaves, with red maples behind it',
        es: 'Cantero con pasto alto y hojas moradas, con arces rojos al fondo',
      },
    },
    caption: { en: 'Mixed bed with fall color', es: 'Cantero mixto con colores de otoño' },
  },
  {
    id: 'gravel-patio',
    photo: {
      large: gravelPatio,
      small: gravelPatioS,
      width: 1040,
      height: 880,
      alt: {
        en: 'Metal table and chairs on a gravel patio, seen through a gap in a tall hedge',
        es: 'Mesa y sillas de metal en un patio de grava, vistas por una abertura en un seto alto',
      },
    },
    caption: { en: 'Gravel patio enclosed by tall hedges', es: 'Patio de grava rodeado de setos altos' },
  },
  {
    id: 'hedge',
    photo: {
      large: hedge,
      small: hedgeS,
      width: 1040,
      height: 780,
      alt: {
        en: 'Trimmed green hedge along a road in front of a grey house',
        es: 'Seto verde recortado junto a la calle, frente a una casa gris',
      },
    },
    caption: { en: 'Level-cut hedge along a street', es: 'Seto recortado a nivel junto a la calle' },
  },
  {
    id: 'leaf-rake',
    photo: {
      large: leafRake,
      small: leafRakeS,
      width: 960,
      height: 640,
      alt: {
        en: 'Red rake resting on a pile of yellow and brown leaves',
        es: 'Rastrillo rojo sobre un montón de hojas amarillas y cafés',
      },
    },
    caption: { en: 'Raked leaves, ready to haul', es: 'Hojas rastrilladas, listas para retirar' },
  },
]

export const areaHead = {
  title: { en: 'Where we work', es: 'Dónde trabajamos' },
  text: {
    en: 'Our shop is in Marlbrook. We mow each town on a set day, so a crew is nearby at least once a week.',
    es: 'Nuestra base está en Marlbrook. Cortamos el césped en cada pueblo un día fijo, así que hay un equipo cerca al menos una vez por semana.',
  },
  town: { en: 'Town', es: 'Pueblo' },
  day: { en: 'Mowing day', es: 'Día de corte' },
  outside: {
    en: 'Just past the line? Ask anyway. We go farther for patios and walls.',
    es: '¿Estás un poco fuera del límite? Pregunta igual. Para patios y muros vamos más lejos.',
  },
  map: {
    en: 'Illustrated map of the service area: Marlbrook in the center, with seven towns around it and a brook running through. The towns are listed next to the map.',
    es: 'Mapa ilustrado de la zona de servicio: Marlbrook en el centro, siete pueblos alrededor y un arroyo que la cruza. La lista de pueblos está junto al mapa.',
  },
}

const monday = { en: 'Monday', es: 'Lunes' }
const tuesday = { en: 'Tuesday', es: 'Martes' }
const wednesday = { en: 'Wednesday', es: 'Miércoles' }
const thursday = { en: 'Thursday', es: 'Jueves' }

/** x and y place the town on the 640 by 600 map. */
export const towns: { name: string; day: Text; x: number; y: number }[] = [
  { name: 'Marlbrook', day: { en: 'Monday and Friday', es: 'Lunes y viernes' }, x: 318, y: 300 },
  { name: 'Dunmarrow', day: tuesday, x: 468, y: 428 },
  { name: 'Low Ferring', day: wednesday, x: 128, y: 350 },
  { name: 'Ostrey Bend', day: tuesday, x: 288, y: 462 },
  { name: 'Pell Corners', day: monday, x: 484, y: 272 },
  { name: 'Quillhaven', day: thursday, x: 412, y: 138 },
  { name: 'Tansy Mill', day: wednesday, x: 158, y: 206 },
  { name: 'Wickerby Green', day: thursday, x: 238, y: 92 },
]

export const quoteHead = {
  title: { en: 'Tell us about your yard', es: 'Cuéntanos de tu jardín' },
  text: {
    en: 'A rough idea is enough. This is what happens next:',
    es: 'Con una idea general basta. Esto es lo que sigue:',
  },
  steps: [
    {
      en: 'We call or write within one business day to set a time.',
      es: 'Te llamamos o escribimos en un día hábil para acordar una visita.',
    },
    {
      en: 'We walk the yard with you. It takes about 30 minutes and costs nothing.',
      es: 'Recorremos el jardín contigo. Toma unos 30 minutos y no cuesta nada.',
    },
    {
      en: 'You get a fixed price in writing, with the month we can start.',
      es: 'Recibes un precio fijo por escrito, con el mes en que podemos empezar.',
    },
  ] as Text[],
  direct: { en: 'Prefer to talk?', es: '¿Prefieres hablar?' },
  submit: { en: 'Request a quote', es: 'Pedir cotización' },
}

export const quoteFields: Field[] = [
  { name: 'name', type: 'text', required: true, half: true, autocomplete: 'name', label: { en: 'Name', es: 'Nombre' } },
  {
    name: 'contact',
    type: 'text',
    required: true,
    half: true,
    label: { en: 'Phone or email', es: 'Teléfono o correo' },
    check: (value) => {
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)
      const digits = value.replace(/\D/g, '').length
      const isPhone = /^[\d\s().+-]+$/.test(value) && digits >= 10 && digits <= 15
      return isEmail || isPhone
        ? null
        : {
            en: 'Enter a phone number with area code, or an email like name@example.com.',
            es: 'Escribe un teléfono con código de área o un correo como nombre@example.com.',
          }
    },
  },
  {
    name: 'job',
    type: 'select',
    required: true,
    label: { en: 'Type of job', es: 'Tipo de trabajo' },
    options: [
      ...services.map((service) => ({ value: service.id, label: service.name })),
      { value: 'other', label: { en: 'Something else', es: 'Otra cosa' } },
    ],
  },
  {
    name: 'size',
    type: 'select',
    required: true,
    half: true,
    label: { en: 'Property size', es: 'Tamaño del terreno' },
    options: [
      { value: 'small', label: { en: 'Under 5,000 sq ft', es: 'Menos de 5,000 pies²' } },
      { value: 'medium', label: { en: '5,000 to 10,000 sq ft', es: 'De 5,000 a 10,000 pies²' } },
      { value: 'large', label: { en: '10,000 sq ft to half an acre', es: 'De 10,000 pies² a medio acre' } },
      { value: 'acre', label: { en: 'Over half an acre', es: 'Más de medio acre' } },
      { value: 'unsure', label: { en: 'Not sure', es: 'No sé' } },
    ],
  },
  {
    name: 'zip',
    type: 'zip',
    required: true,
    half: true,
    autocomplete: 'postal-code',
    label: { en: 'ZIP code', es: 'Código postal' },
  },
  {
    name: 'details',
    type: 'textarea',
    required: true,
    label: { en: 'What would you like done?', es: '¿Qué necesitas que hagamos?' },
    hint: {
      en: 'Mention slopes, gates, pets or anything else we should plan for.',
      es: 'Menciona pendientes, portones, mascotas o cualquier otra cosa que debamos saber.',
    },
  },
]

export const footer = {
  visit: { en: 'Shop and office', es: 'Taller y oficina' },
  contact: { en: 'Contact', es: 'Contacto' },
  hours: { en: 'Hours', es: 'Horario' },
  hoursLines: [
    { en: 'Monday to Friday, 7 am to 5 pm', es: 'Lunes a viernes, de 7 a. m. a 5 p. m.' },
    { en: 'Saturday, phone only, 8 am to noon', es: 'Sábado, solo por teléfono, de 8 a. m. al mediodía' },
  ] as Text[],
  invented: {
    en: 'Marlbrook Yard Co., its towns, prices and contact details are invented for this sample.',
    es: 'Marlbrook Yard Co., sus pueblos, precios y datos de contacto son inventados para esta muestra.',
  },
}
