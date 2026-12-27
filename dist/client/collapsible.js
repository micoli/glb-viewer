// Each arrow points where the edge of the panel goes when clicked.
const arrows = {
    models: { open: '◂', collapsed: '▸' },
    controls: { open: '▾', collapsed: '▴' },
};
const readCollapsed = (panel) => {
    try {
        return localStorage.getItem(`glb-viewer:${panel}:collapsed`) === 'true';
    }
    catch {
        return false;
    }
};
const writeCollapsed = (panel, collapsed) => {
    try {
        localStorage.setItem(`glb-viewer:${panel}:collapsed`, String(collapsed));
    }
    catch {
        // The layout then simply resets on the next load.
    }
};
export function bindCollapsible(panel, button) {
    const apply = (collapsed) => {
        document.body.dataset[panel] = collapsed ? 'collapsed' : 'open';
        button.textContent = arrows[panel][collapsed ? 'collapsed' : 'open'];
        button.title = `${collapsed ? 'Show' : 'Hide'} ${panel}`;
        button.setAttribute('aria-label', button.title);
        button.setAttribute('aria-expanded', String(!collapsed));
    };
    apply(readCollapsed(panel));
    const setCollapsed = (collapsed) => {
        writeCollapsed(panel, collapsed);
        apply(collapsed);
    };
    button.addEventListener('click', () => setCollapsed(document.body.dataset[panel] !== 'collapsed'));
    return setCollapsed;
}
