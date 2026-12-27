export type Panel = 'models' | 'controls';
export declare function bindCollapsible(panel: Panel, button: HTMLButtonElement): (collapsed: boolean) => void;
