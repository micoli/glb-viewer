export const readUrlState = (href) => {
    const url = new URL(href);
    return {
        filter: url.searchParams.get('filter') ?? '',
        selected: new Set(url.hash.slice(1).split(',').filter(Boolean).map(decodeURIComponent)),
    };
};
export const writeUrlState = (href, { filter, selected }) => {
    const url = new URL(href);
    if (filter)
        url.searchParams.set('filter', filter);
    else
        url.searchParams.delete('filter');
    url.hash = [...selected].map(encodeURIComponent).join(',');
    return url.href;
};
