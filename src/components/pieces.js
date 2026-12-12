const urls = import.meta.glob('../../assets/pieces/merida/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
})

const byName = Object.fromEntries(
  Object.entries(urls).map(([path, url]) => [path.split('/').pop().replace('.svg', ''), url]),
)

const TYPE_NAMES = { p: 'Bauer', n: 'Springer', b: 'Läufer', r: 'Turm', q: 'Dame', k: 'König' }

export function pieceSrc(color, type) {
  return byName[color + type.toUpperCase()]
}

export function pieceName(color, type) {
  const feminine = type === 'q'
  const adjective = color === 'w' ? 'weiß' : 'schwarz'
  return `${adjective}${feminine ? 'e' : 'er'} ${TYPE_NAMES[type]}`
}
