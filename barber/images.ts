const files = import.meta.glob<string>('./img/*.avif', { eager: true, import: 'default' })

/** Builds a srcset from every size of one photo, for example hero-560.avif and hero-1100.avif. */
export function srcset(name: string): string {
  return Object.entries(files)
    .filter(([path]) => path.startsWith(`./img/${name}-`))
    .map(([path, url]) => `${url} ${path.match(/-(\d+)\.avif$/)![1]}w`)
    .join(', ')
}

/** Smallest size of a photo, for browsers that ignore srcset. */
export function src(name: string): string {
  return Object.entries(files).find(([path]) => path.startsWith(`./img/${name}-`))![1]
}
