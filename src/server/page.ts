export const renderPage = (title: string, entry: string): string => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${title}</title>
</head>
<body>
<aside id="models-panel">
  <input id="filter" type="search" placeholder="Filter models (regex)" autocomplete="off" spellcheck="false" />
  <div id="selection">
    <button id="select-all" type="button">Select all</button>
    <button id="select-none" type="button">Select none</button>
  </div>
  <ul id="models"></ul>
</aside>
<div id="edge-models" class="edge">
  <div id="resize-models" class="resizer" role="separator" aria-orientation="vertical" aria-label="Resize models" tabindex="0"></div>
  <button id="toggle-models" class="toggle" type="button" aria-controls="models-panel" aria-expanded="true"></button>
</div>
<main>
  <div id="stage"><canvas id="canvas"></canvas></div>
  <div id="edge-controls" class="edge">
    <div id="resize-controls" class="resizer" role="separator" aria-orientation="horizontal" aria-label="Resize controls" tabindex="0"></div>
    <button id="toggle-controls" class="toggle" type="button" aria-controls="controls" aria-expanded="true"></button>
  </div>
  <footer>
    <div id="controls">
    <label id="tone-control" hidden>Tone <select id="tone"></select></label>
    <label>Clip <select id="clip" disabled></select></label>
    <label><input id="shadows" type="checkbox" checked /> Shadows</label>
    <label id="alternate-control" hidden><input id="alternate" type="checkbox" /> <span id="alternate-label"></span></label>
    <label><input id="grid" type="checkbox" checked /> Grid</label>
    <label><input id="skeleton" type="checkbox" disabled /> Skeleton</label>
    <button id="frame" type="button">Frame</button>
    <span id="info"></span>
    </div>
  </footer>
</main>
<script type="module" src="${entry}"></script>
</body>
</html>
`
