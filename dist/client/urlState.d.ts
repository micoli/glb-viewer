export interface UrlState {
    filter: string;
    selected: Set<string>;
}
export declare const readUrlState: (href: string) => UrlState;
export declare const writeUrlState: (href: string, { filter, selected }: UrlState) => string;
