import type { Panel } from './collapsible.ts'

const limits: Record<Panel, { collapseBelow: number; min: number; share: number }> = {
  models: { collapseBelow: 80, min: 180, share: 0.6 },
  controls: { collapseBelow: 24, min: 44, share: 0.6 },
}

// The size the panel takes when its edge is dragged there, or nothing when that closes it.
export const panelSize = (panel: Panel, wanted: number, viewport: number): number | undefined => {
  const { collapseBelow, min, share } = limits[panel]
  if (wanted < collapseBelow) return undefined
  return Math.round(Math.max(min, Math.min(wanted, viewport * share)))
}
