// A regular expression, matched ignoring case. A half typed one is read as plain text.
export function modelFilter(query) {
    try {
        const pattern = new RegExp(query, 'i');
        return { valid: true, matches: (key) => pattern.test(key) };
    }
    catch {
        const needle = query.toLowerCase();
        return { valid: false, matches: (key) => key.toLowerCase().includes(needle) };
    }
}
