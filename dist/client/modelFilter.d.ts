export interface ModelFilter {
    valid: boolean;
    matches(key: string): boolean;
}
export declare function modelFilter(query: string): ModelFilter;
