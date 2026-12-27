export type Panel = 'models' | 'controls'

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
    button.textContent = `${collapsed ? 'Show' : 'Hide'} ${panel}`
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
