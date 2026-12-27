// The selection is written in the filter: a model is selected when its name is one of the top level alternatives.

const splitTerms = (query: string): string[] => {
  const terms = ['']
  let depth = 0
  let inClass = false
  for (let index = 0; index < query.length; index++) {
    const char = query[index]!
    if (char === '|' && !depth && !inClass) {
      terms.push('')
      continue
    }
    const token = char === '\\' ? char + (query[++index] ?? '') : char
    terms[terms.length - 1] += token
    if (inClass) inClass = char !== ']'
    else if (char === '[') inClass = true
    else if (char === '(') depth++
    else if (char === ')') depth--
  }
  return terms.filter(Boolean)
}

const asTerm = (key: string) => key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const lowered = (values: readonly string[]) => new Set(values.map((value) => value.toLowerCase()))

export const selectedKeys = (query: string, keys: readonly string[]): Set<string> => {
  const terms = lowered(splitTerms(query))
  return new Set(keys.filter((key) => terms.has(asTerm(key).toLowerCase())))
}

export const addTerms = (query: string, keys: readonly string[]): string => {
  const terms = splitTerms(query)
  const present = lowered(terms)
  return [...terms, ...keys.map(asTerm).filter((term) => !present.has(term.toLowerCase()))].join('|')
}

export const removeTerms = (query: string, keys: readonly string[]): string => {
  const removed = lowered(keys.map(asTerm))
  return splitTerms(query)
    .filter((term) => !removed.has(term.toLowerCase()))
    .join('|')
}
