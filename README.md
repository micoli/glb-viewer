# glb-viewer

A viewer for the GLB models of a project, run by [Vite](https://vite.dev). It lists the models, shows one or several side by side, plays their clips and reloads them as soon as a file is written, so an export from Blender or a generator shows up at once.

- The filter is a regular expression, kept in the URL: `http://localhost:5190/?filter=lla|props/lamp`.
- A model named exactly by one of its alternatives is selected: here `props/lamp`, while `lla` only lists. Checking a model adds its name.
- Side list and controls resized by dragging their edge, and collapsed by dragging it to the border.
- Shadows, grid, skeleton, animation clips, texture tones and an optional second lighting.
- Triangle count and size of each model.

## Install

```bash
npm install --save-dev git+https://github.com/micoli/glb-viewer.git#v0.1.4
```

Install a tag, not a branch: only the tags hold the built `dist`, so the package needs no install script and works with `npm ci --ignore-scripts`. `three` and `vite` are peer dependencies.

## Use

Create `tools/glb-viewer/vite.config.ts`:

```ts
import { glbViewer } from '@micoli/glb-viewer'
import { defineConfig } from 'vite'

export default defineConfig(glbViewer({ root: import.meta.dirname }))
```

and a script in `package.json`:

```json
"glb-viewer": "vite --config tools/glb-viewer/vite.config.ts"
```

## Options

Paths start from the closest `package.json` above `root`.

| Option | Default | |
| --- | --- | --- |
| `root` | required | Folder of the Vite config |
| `modelsDir` | `public/models` | Folder of the models, read with its subfolders |
| `title` | `GLB viewer` | Title of the page |
| `port` | `5190` | |
| `look` | `studio` | `studio` (perspective, daylight), `indoor` (isometric, dark) or a `ViewerLook` |
| `loader` | | Browser module that loads the models, see below |
| `listModels` | every GLB | Lists the models as `{ key, modified, tones? }` |
| `resolvePath` | | Turns a path requested under `/glb/` into a file of `modelsDir` |
| `plugins` | | More Vite plugins |

## Loading the models as the game does

`loader` names a module whose default export is a `LoadModels`. It receives the models to show and the selected tone, and returns one object with its clips per model:

```ts
import type { LoadModels } from '@micoli/glb-viewer/client'

const loadModels: LoadModels = async (models, tone) => { /* fetch from /glb/<key>.glb */ }

export default loadModels
```

## Development

```bash
npm ci
npm test
npm run build
```

`npm run release -- 0.2.0` checks the package, then commits the version and pushes it with a tag that holds `dist`.
