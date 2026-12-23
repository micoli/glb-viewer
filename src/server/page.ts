export const renderPage = (title: string, entry: string): string => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${title}</title>
</head>
<body>
<aside id="models-panel">
  <input id="filter" type="search" placeholder="Filter models" autocomplete="off" />
  <ul id="models"></ul>
</aside>
<main>
  <div id="stage"><canvas id="canvas"></canvas><button id="toggle-models" type="button" aria-controls="models-panel" aria-expanded="true"></button></div>
  <footer>
    <button id="toggle-controls" type="button" aria-controls="controls" aria-expanded="true"></button>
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
