export type Panel = 'models' | 'controls'

// Each arrow points where the edge of the panel goes when clicked.
const arrows: Record<Panel, { open: string; collapsed: string }> = {
  models: { open: '◂', collapsed: '▸' },
  controls: { open: '▾', collapsed: '▴' },
}

const readCollapsed = (panel: Panel): boolean => {
  try {
    return localStorage.getItem(`glb-viewer:${panel}:collapsed`) === 'true'
  } catch {
    return false
  }
}

const writeCollapsed = (panel: Panel, collapsed: boolean) => {
  try {
    localStorage.setItem(`glb-viewer:${panel}:collapsed`, String(collapsed))
  } catch {
    // The layout then simply resets on the next load.
  }
}

export function bindCollapsible(panel: Panel, button: HTMLButtonElement) {
  const apply = (collapsed: boolean) => {
    document.body.dataset[panel] = collapsed ? 'collapsed' : 'open'
    button.textContent = arrows[panel][collapsed ? 'collapsed' : 'open']
    button.title = `${collapsed ? 'Show' : 'Hide'} ${panel}`
    button.setAttribute('aria-label', button.title)
    button.setAttribute('aria-expanded', String(!collapsed))
  }
  apply(readCollapsed(panel))
  const setCollapsed = (collapsed: boolean) => {
    writeCollapsed(panel, collapsed)
    apply(collapsed)
  }
  button.addEventListener('click', () => setCollapsed(document.body.dataset[panel] !== 'collapsed'))
  return setCollapsed
}
