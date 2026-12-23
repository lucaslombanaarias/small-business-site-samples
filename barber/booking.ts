import { today, type Field, type Option } from '../shared/form'
import type { Text } from '../shared/i18n'
import { barbers, booking, openDays, quick, services } from './content'

const SATURDAY = 6

/** Reads "2026-03-14" as a local date, so the weekday never shifts by time zone. */
function weekday(date: string): number {
  const [year, month, day] = date.split('-').map(Number)
  return new Date(year, month - 1, day).getDay()
}

function checkDate(date: string, all: Record<string, string>): Text | null {
  const day = weekday(date)
  if (!openDays.includes(day)) return booking.closed
  const barber = barbers.find((b) => b.id === all.barber)
  return barber && !barber.days.includes(day) ? booking.notIn(barber) : null
}

function checkTime(time: string, all: Record<string, string>): Text | null {
  if (!all.date || !openDays.includes(weekday(all.date))) return null
  const hour = Number(time)
  if (weekday(all.date) === SATURDAY) {
    if (hour > 16) return booking.timeSaturday
  } else if (hour < 10) {
    return booking.timeWeekday
  }
  return all.date === today() && hour <= new Date().getHours() ? booking.timePast : null
}

const hourOption = (hour: number): Option => {
  const clock = `${hour > 12 ? hour - 12 : hour}:00`
  return {
    value: String(hour),
    label: { en: `${clock} ${hour < 12 ? 'a.m.' : 'p.m.'}`, es: `${clock} ${hour < 12 ? 'a. m.' : 'p. m.'}` },
  }
}

export const fields: Field[] = [
  { name: 'name', label: booking.name, type: 'text', required: true, autocomplete: 'name', half: true },
  { name: 'phone', label: booking.phone, type: 'tel', required: true, autocomplete: 'tel', half: true },
  {
    name: 'service',
    label: booking.service,
    type: 'select',
    required: true,
    options: [...services, ...quick].map((s) => ({
      value: s.id,
      label: { en: `${s.name.en}, $${s.price}`, es: `${s.name.es}, $${s.price}` },
    })),
  },
  {
    name: 'barber',
    label: booking.barber,
    type: 'select',
    required: true,
    options: [
      { value: 'any', label: booking.anyone },
      ...barbers.map((b) => ({
        value: b.id,
        label: { en: `${b.name} (${b.whenShort.en})`, es: `${b.name} (${b.whenShort.es})` },
      })),
    ],
  },
  {
    name: 'date',
    label: booking.date,
    hint: booking.dateHint,
    type: 'date',
    required: true,
    half: true,
    check: checkDate,
  },
  {
    name: 'time',
    label: booking.time,
    hint: booking.timeHint,
    type: 'select',
    required: true,
    half: true,
    options: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18].map(hourOption),
    check: checkTime,
  },
]
