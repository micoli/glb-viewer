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
        button.textContent = `${collapsed ? 'Show' : 'Hide'} ${panel}`;
        button.setAttribute('aria-expanded', String(!collapsed));
    };
    apply(readCollapsed(panel));
    button.addEventListener('click', () => {
        const collapsed = document.body.dataset[panel] !== 'collapsed';
        writeCollapsed(panel, collapsed);
        apply(collapsed);
    });
}
