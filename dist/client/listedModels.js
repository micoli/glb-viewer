export function listedModels(catalog, query, selected) {
    const needle = query.trim().toLowerCase();
    return catalog.filter(({ key }) => selected.has(key) || key.toLowerCase().includes(needle));
}
