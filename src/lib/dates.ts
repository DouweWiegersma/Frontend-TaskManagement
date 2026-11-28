const months = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec']

export function toApiDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-')
  return `${day}-${month}-${year}`
}

export function displayDate(value: string | null | undefined): string {
  if (!value) return 'Geen datum'
  const [datePart, timePart] = value.split(' ')
  const [day, month, year] = datePart.split('-')
  const monthIndex = Number(month) - 1
  if (!day || !year || monthIndex < 0 || monthIndex > 11) return value
  const date = `${Number(day)} ${months[monthIndex]} ${year}`
  return timePart ? `${date}, ${timePart}` : date
}
