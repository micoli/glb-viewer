export interface UrlState {
  filter: string
  selected: Set<string>
}

export const readUrlState = (href: string): UrlState => {
  const url = new URL(href)
  return {
    filter: url.searchParams.get('filter') ?? '',
    selected: new Set(url.hash.slice(1).split(',').filter(Boolean).map(decodeURIComponent)),
  }
}

export const writeUrlState = (href: string, { filter, selected }: UrlState): string => {
  const url = new URL(href)
  if (filter) url.searchParams.set('filter', filter)
  else url.searchParams.delete('filter')
  url.hash = [...selected].map(encodeURIComponent).join(',')
  return url.href
}
