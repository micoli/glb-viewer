import { panelSize } from './panelSize.js';
const keyStep = 16;
export function bindResizable(panel, handle, setCollapsed) {
    const horizontal = panel === 'models';
    const property = horizontal ? '--models-width' : '--controls-height';
    const storageKey = `glb-viewer:${panel}:size`;
    // Without a size, the panel takes its default one.
    const apply = (size) => {
        if (size === undefined)
            document.body.style.removeProperty(property);
        else
            document.body.style.setProperty(property, `${size}px`);
    };
    const store = (size) => {
        try {
            if (size === undefined)
                localStorage.removeItem(storageKey);
            else
                localStorage.setItem(storageKey, String(size));
        }
        catch {
            // The size then simply resets on the next load.
        }
    };
    const appliedSize = () => Number.parseFloat(document.body.style.getPropertyValue(property)) || undefined;
    let sizeBeforeDrag;
    // A panel dragged shut keeps the size it had, to reopen with it.
    const resize = (wanted) => {
        const size = panelSize(panel, wanted, horizontal ? innerWidth : innerHeight);
        setCollapsed(size === undefined);
        const kept = size ?? sizeBeforeDrag;
        apply(kept);
        store(kept);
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
        sizeBeforeDrag = appliedSize();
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
        sizeBeforeDrag = appliedSize();
        resize(currentSize() + (event.key === grow ? keyStep : -keyStep));
    });
}
