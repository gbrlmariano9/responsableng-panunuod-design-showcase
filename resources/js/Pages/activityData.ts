export function videoSearchUrl(title: string) {
    return `https://www.youtube.com/@MTRCBgov/search?query=${encodeURIComponent(title)}`;
}
