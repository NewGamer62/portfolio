/**
 * Calculates age in full years from an ISO date string (YYYY-MM-DD).
 */
export function calculateAge(birthDateIso: string, referenceDate: Date = new Date()): number {
  const parts = birthDateIso.split('-').map(Number)
  const year = parts[0] ?? 0
  const month = parts[1] ?? 1
  const day = parts[2] ?? 1

  const refYear = referenceDate.getFullYear()
  const refMonth = referenceDate.getMonth() + 1
  const refDay = referenceDate.getDate()

  let age = refYear - year
  if (refMonth < month || (refMonth === month && refDay < day)) {
    age -= 1
  }
  return age
}
