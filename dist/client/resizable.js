import { panelSize } from './panelSize.js';
const keyStep = 16;
export function bindResizable(panel, handle, setCollapsed) {
    const horizontal = panel === 'models';
    const property = horizontal ? '--models-width' : '--controls-height';
    const storageKey = `glb-viewer:${panel}:size`;
    const apply = (size) => document.body.style.setProperty(property, `${size}px`);
    const resize = (wanted) => {
        const size = panelSize(panel, wanted, horizontal ? innerWidth : innerHeight);
        setCollapsed(size === undefined);
        if (size === undefined)
            return;
        apply(size);
        try {
            localStorage.setItem(storageKey, String(size));
        }
        catch {
            // The size then simply resets on the next load.
        }
    };
    const currentSize = () => {
        const box = handle.getBoundingClientRect();
        return horizontal ? box.left : innerHeight - box.bottom;
    };
    try {
        const stored = Number(localStorage.getItem(storageKey));
        if (stored > 0)
            apply(stored);
    }
    catch {
        // Without storage the panel keeps its default size.
    }
    handle.addEventListener('pointerdown', (event) => {
        event.preventDefault();
        handle.setPointerCapture(event.pointerId);
    });
    handle.addEventListener('pointermove', (event) => {
        if (!handle.hasPointerCapture(event.pointerId))
            return;
        resize(horizontal ? event.clientX : innerHeight - event.clientY);
    });
    handle.addEventListener('keydown', (event) => {
        const [grow, shrink] = horizontal ? ['ArrowRight', 'ArrowLeft'] : ['ArrowUp', 'ArrowDown'];
        if (event.key !== grow && event.key !== shrink)
            return;
        event.preventDefault();
        if (event.key === grow && document.body.dataset[panel] === 'collapsed')
            return setCollapsed(false);
        resize(currentSize() + (event.key === grow ? keyStep : -keyStep));
    });
}
