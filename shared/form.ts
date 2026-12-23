import type { Text } from './i18n'

export interface Option {
  value: string
  label: Text
}

export interface Field {
  name: string
  label: Text
  type: 'text' | 'email' | 'tel' | 'date' | 'number' | 'zip' | 'select' | 'textarea'
  required?: boolean
  hint?: Text
  autocomplete?: string
  options?: Option[]
  /** For number fields. */
  min?: number
  max?: number
  /** Shares a row with the next half-width field on wide screens. */
  half?: boolean
  /** Extra rule. Runs last, only when the field has a valid value. */
  check?: (value: string, all: Record<string, string>) => Text | null
}

/** Local date as YYYY-MM-DD, moved ahead by whole years if asked. */
export function today(yearsAhead = 0): string {
  const now = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${now.getFullYear() + yearsAhead}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

export function validate(field: Field, all: Record<string, string>): Text | null {
  const value = (all[field.name] ?? '').trim()

  if (!value) {
    if (!field.required) return null
    return field.type === 'select'
      ? { en: 'Choose an option.', es: 'Elige una opción.' }
      : { en: 'Fill in this field.', es: 'Completa este campo.' }
  }
  if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
    return {
      en: 'Enter an email like name@example.com.',
      es: 'Escribe un correo como nombre@example.com.',
    }
  }
  if (field.type === 'tel') {
    const digits = value.replace(/\D/g, '')
    if (/[^\d\s().+-]/.test(value) || digits.length < 10 || digits.length > 15) {
      return {
        en: 'Enter a phone number with area code, like 217-555-0100.',
        es: 'Escribe un teléfono con código de área, como 217-555-0100.',
      }
    }
  }
  if (field.type === 'zip' && !/^\d{5}(-\d{4})?$/.test(value)) {
    return { en: 'Enter a 5-digit ZIP code.', es: 'Escribe un código postal de 5 dígitos.' }
  }
  if (field.type === 'date' && value < today()) {
    return { en: 'Choose today or a later date.', es: 'Elige hoy o una fecha posterior.' }
  }
  if (field.type === 'date' && value > today(1)) {
    return { en: 'Choose a date within the next year.', es: 'Elige una fecha dentro del próximo año.' }
  }
  if (field.type === 'number') {
    const n = Number(value)
    const min = field.min ?? 1
    const max = field.max ?? 999
    if (!/^\d+$/.test(value) || n < min || n > max) {
      return {
        en: `Enter a whole number from ${min} to ${max}.`,
        es: `Escribe un número entero del ${min} al ${max}.`,
      }
    }
  }
  return field.check?.(value, all) ?? null
}
