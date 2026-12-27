export const readFilter = (href) => new URL(href).searchParams.get('filter') ?? '';
export const writeFilter = (href, filter) => {
    const url = new URL(href);
    if (filter)
        url.searchParams.set('filter', filter);
    else
        url.searchParams.delete('filter');
    url.hash = '';
    // Left readable: the alternatives are what the URL is shared for.
    url.search = url.search.replaceAll('%7C', '|');
    return url.href;
};
