import { format, parseISO, startOfDay } from 'date-fns'

/** Indian Rupee sign (U+20B9), ASCII-safe for source files saved as UTF-8. */
export const INR_SYMBOL = '\u20B9'

const inrCurrencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

export function formatInr(amount: number): string {
  return inrCurrencyFormatter.format(amount)
}

export function formatBookingDate(dateStr: string): string {
  if (!dateStr) return ''
  try {
    return format(parseISO(dateStr), 'd MMMM yyyy')
  } catch {
    return dateStr
  }
}

export function isPastDate(dateStr: string): boolean {
  try {
    return startOfDay(parseISO(dateStr)) < startOfDay(new Date())
  } catch {
    return true
  }
}

export function displayOptional(value?: string): string {
  const v = value?.trim()
  return v ? v : 'Not Provided'
}