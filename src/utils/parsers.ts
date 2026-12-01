export function tryParseInt(str: string): number | null {
    const n = parseInt(str);
    return isNaN(n) ? null : n;
}