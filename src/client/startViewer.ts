import type { CatalogModel } from '../catalog.ts'
import type { ViewerLook } from '../look.ts'
import { bindCollapsible } from './collapsible.ts'
import { addTerms, removeTerms, selectedKeys } from './filterTerms.ts'
import { modelFilter } from './modelFilter.ts'
import type { LoadedModel, LoadModels } from './loadModels.ts'
import { describeModel } from './modelStats.ts'
import { bindResizable } from './resizable.ts'
import { readFilter, writeFilter } from './urlState.ts'
import { ViewerScene } from './viewerScene.ts'

export interface ViewerOptions {
  look: ViewerLook
  loadModels: LoadModels
}

export interface Viewer {
  refresh(): Promise<void>
}

const element = <T extends HTMLElement>(id: string) => document.getElementById(id) as T

const fetchCatalog = async (): Promise<CatalogModel[]> => (await fetch('/api/models')).json()

export function startViewer({ look, loadModels }: ViewerOptions): Viewer {
  const list = element<HTMLUListElement>('models')
  const filter = element<HTMLInputElement>('filter')
  const toneSelect = element<HTMLSelectElement>('tone')
  const clipSelect = element<HTMLSelectElement>('clip')
  const skeletonBox = element<HTMLInputElement>('skeleton')
  const info = element('info')
  const scene = new ViewerScene(element<HTMLCanvasElement>('canvas'), look)

  let catalog: CatalogModel[] = []
  filter.value = readFilter(location.href)
  let selected = new Set<string>()
  let tone: string | undefined
  let refitOnNextShow = true
  let latestShow = 0

  const catalogKeys = () => catalog.map(({ key }) => key)

  // Reads the selection from the filter again, and tells whether it changed.
  const syncSelection = () => {
    history.replaceState(null, '', writeFilter(location.href, filter.value))
    const next = selectedKeys(filter.value, catalogKeys())
    const changed = next.size !== selected.size || [...next].some((key) => !selected.has(key))
    selected = next
    if (changed) refitOnNextShow = true
    return changed
  }

  const writeQuery = (query: string) => {
    filter.value = query
    if (syncSelection()) void showSelection()
  }

  // The list is left as it is, so several models can be checked in a row.
  const toggleModel = (key: string, checked: boolean) => writeQuery((checked ? addTerms : removeTerms)(filter.value, [key]))

  const selectListed = () => {
    const { matches } = modelFilter(filter.value)
    writeQuery(addTerms(filter.value, catalogKeys().filter(matches)))
    renderList()
  }

  const selectNone = () => {
    writeQuery(removeTerms(filter.value, [...selected]))
    renderList()
  }

  const modelItem = (key: string) => {
    const item = document.createElement('li')
    const label = document.createElement('label')
    const box = document.createElement('input')
    box.type = 'checkbox'
    box.checked = selected.has(key)
    box.addEventListener('change', () => toggleModel(key, box.checked))
    label.append(box, key)
    item.append(label)
    return item
  }

  function renderList() {
    const current = modelFilter(filter.value)
    filter.setAttribute('aria-invalid', String(!current.valid))
    list.replaceChildren(...catalogKeys().filter(current.matches).map(modelItem))
  }

  function renderTones(models: CatalogModel[]) {
    element('tone-control').hidden = !catalog.some(({ tones }) => tones?.length)
    const tones = [...new Set(models.flatMap((model) => model.tones ?? []))].sort()
    toneSelect.replaceChildren(...tones.map((id) => new Option(`Tone ${id}`, id, false, id === tone)))
    toneSelect.disabled = tones.length < 2
  }

  function renderClips(items: LoadedModel[]) {
    const previous = clipSelect.value
    const clips = [...new Set(items.flatMap((item) => item.clips.map(({ name }) => name)))].sort()
    clipSelect.replaceChildren(new Option('Rest pose', ''), ...clips.map((name) => new Option(name, name)))
    clipSelect.value = clips.includes(previous) ? previous : ''
    clipSelect.disabled = clips.length === 0
    scene.playClip(clipSelect.value)
  }

  async function showSelection() {
    const show = ++latestShow
    const models = catalog.filter(({ key }) => selected.has(key))
    renderTones(models)
    let items: LoadedModel[]
    try {
      items = await loadModels(models, tone)
    } catch (error) {
      if (show === latestShow) info.textContent = `Load failed: ${error instanceof Error ? error.message : String(error)}`
      return
    }
    if (show !== latestShow) return
    scene.show(items)
    renderClips(items)
    skeletonBox.disabled = !scene.hasSkeleton
    if (refitOnNextShow && items.length) {
      scene.frame()
      refitOnNextShow = false
    }
    info.textContent = items.map(({ object }, index) => describeModel(models[index]!.key, object)).join('\n')
  }

  async function refresh() {
    catalog = await fetchCatalog()
    selected = selectedKeys(filter.value, catalogKeys())
    renderList()
    await showSelection()
  }

  const onToggle = (id: string, apply: (checked: boolean) => void) => {
    const box = element<HTMLInputElement>(id)
    box.addEventListener('change', () => apply(box.checked))
  }

  if (look.alternate) {
    element('alternate-control').hidden = false
    element('alternate-label').textContent = look.alternate.label
  }
  for (const panel of ['models', 'controls'] as const) {
    const setCollapsed = bindCollapsible(panel, element<HTMLButtonElement>(`toggle-${panel}`))
    bindResizable(panel, element(`resize-${panel}`), setCollapsed)
  }
  filter.addEventListener('input', () => {
    const changed = syncSelection()
    renderList()
    if (changed) void showSelection()
  })
  element('select-all').addEventListener('click', selectListed)
  element('select-none').addEventListener('click', selectNone)
  clipSelect.addEventListener('change', () => scene.playClip(clipSelect.value))
  toneSelect.addEventListener('change', () => {
    tone = toneSelect.value
    void showSelection()
  })
  onToggle('shadows', (checked) => scene.setShadows(checked))
  onToggle('alternate', (checked) => scene.setAlternate(checked))
  onToggle('grid', (checked) => scene.setGrid(checked))
  onToggle('skeleton', (checked) => scene.setSkeleton(checked))
  element('frame').addEventListener('click', () => scene.frame())

  void refresh()
  return { refresh }
}
