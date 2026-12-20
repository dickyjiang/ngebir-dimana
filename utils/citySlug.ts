/** Turns a city name into a URL slug, e.g. "Jakarta Selatan" -> "jakarta-selatan". Keep in sync with server/utils/barCities.ts. */
export function citySlug(name: string): string {
  return name
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
