function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/**
 * Matches a tech filter against a stack tag using Unicode token boundaries
 * so short tokens like "Go" do not match substrings like "MongoDB".
 */
export function matchesTechTag(stackItem: string, techFilter: string): boolean {
  const needle = techFilter.trim()
  if (!needle) return false
  const pattern = new RegExp(`(?<![\\p{L}\\p{N}])${escapeRegex(needle)}(?![\\p{L}\\p{N}])`, 'iu')
  return pattern.test(stackItem)
}
