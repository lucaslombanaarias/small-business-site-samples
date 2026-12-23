import { today, type Field, type Option } from '../shared/form'
import type { Text } from '../shared/i18n'

interface DayHours {
  day: Text
  /** Opening and closing time in minutes after midnight, or null when closed. */
  open: [number, number] | null
}

const at = (hour: number, minute = 0) => hour * 60 + minute

/** Index matches Date.getDay(): 0 is Sunday. */
export const week: DayHours[] = [
  { day: { en: 'Sunday', es: 'Domingo' }, open: [at(10), at(20)] },
  { day: { en: 'Monday', es: 'Lunes' }, open: null },
  { day: { en: 'Tuesday', es: 'Martes' }, open: [at(11), at(21)] },
  { day: { en: 'Wednesday', es: 'Miércoles' }, open: [at(11), at(21)] },
  { day: { en: 'Thursday', es: 'Jueves' }, open: [at(11), at(21)] },
  { day: { en: 'Friday', es: 'Viernes' }, open: [at(11), at(22)] },
  { day: { en: 'Saturday', es: 'Sábado' }, open: [at(11), at(22)] },
]

/** Days in the order people read them, Monday first. */
export const weekOrder = [1, 2, 3, 4, 5, 6, 0]

/** The last table is seated this many minutes before closing. */
const LAST_TABLE = 60

export function clock(minutes: number): Text {
  const hour = Math.floor(minutes / 60)
  const rest = minutes % 60
  const time = `${hour % 12 || 12}${rest ? `:${String(rest).padStart(2, '0')}` : ''}`
  return hour < 12 ? { en: `${time} am`, es: `${time} a. m.` } : { en: `${time} pm`, es: `${time} p. m.` }
}

export function hoursText(open: DayHours['open']): Text {
  if (!open) return { en: 'Closed', es: 'Cerrado' }
  const [from, to] = open.map(clock)
  return { en: `${from.en} to ${to.en}`, es: `${from.es} a ${to.es}` }
}

function dayOf(date: string): number {
  const [year, month, day] = date.split('-').map(Number)
  return new Date(year, month - 1, day).getDay()
}

const plural: Text[] = [
  { en: 'Sundays', es: 'Los domingos' },
  { en: 'Mondays', es: 'Los lunes' },
  { en: 'Tuesdays', es: 'Los martes' },
  { en: 'Wednesdays', es: 'Los miércoles' },
  { en: 'Thursdays', es: 'Los jueves' },
  { en: 'Fridays', es: 'Los viernes' },
  { en: 'Saturdays', es: 'Los sábados' },
]

export const checkDate: Field['check'] = (date) => {
  const day = dayOf(date)
  if (week[day].open) return null
  return {
    en: `We are closed on ${plural[day].en}. Pick a day from Tuesday to Sunday.`,
    es: `${plural[day].es} cerramos. Elige un día de martes a domingo.`,
  }
}

export const checkTime: Field['check'] = (value, all) => {
  const open = all.date ? week[dayOf(all.date)].open : null
  // Without an open day, the date field already shows the problem.
  if (!open) return null
  const time = Number(value)
  const last = open[1] - LAST_TABLE
  if (time < open[0] || time > last) {
    const day = plural[dayOf(all.date)]
    return {
      en: `On ${day.en} we take reservations from ${clock(open[0]).en} to ${clock(last).en}.`,
      es: `${day.es} tomamos reservaciones de ${clock(open[0]).es} a ${clock(last).es}`,
    }
  }
  const now = new Date()
  if (all.date === today() && time <= now.getHours() * 60 + now.getMinutes()) {
    return {
      en: 'That time has already passed today. Pick a later one, or another day.',
      es: 'Esa hora ya pasó hoy. Elige una más tarde u otro día.',
    }
  }
  return null
}

const openDays = week.flatMap((day) => (day.open ? [day.open] : []))
const first = Math.min(...openDays.map(([from]) => from))
const final = Math.max(...openDays.map(([, to]) => to)) - LAST_TABLE

export const timeOptions: Option[] = []
for (let time = first; time <= final; time += 30) {
  timeOptions.push({ value: String(time), label: clock(time) })
}
