export function listedModels(catalog, filter, selected) {
    return catalog.filter(({ key }) => selected.has(key) || filter.matches(key));
}
