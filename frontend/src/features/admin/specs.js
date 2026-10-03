// Las specs se editan como texto "Clave: valor" (una por línea).

export function specsToText(specs) {
  return specs ? Object.entries(specs).map(([key, value]) => `${key}: ${value}`).join('\n') : ''
}

export function textToSpecs(text) {
  const specs = {}
  for (const line of text.split('\n')) {
    const separator = line.indexOf(':')
    if (separator < 1) continue
    const key = line.slice(0, separator).trim()
    const value = line.slice(separator + 1).trim()
    if (key && value) specs[key] = value
  }
  return specs
}
