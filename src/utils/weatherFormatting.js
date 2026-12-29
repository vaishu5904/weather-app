export function convertTemperature(celsius, unit) {
  return unit === 'fahrenheit' ? (celsius * 9) / 5 + 32 : celsius
}

export function formatTemperature(celsius, unit) {
  return `${Math.round(convertTemperature(celsius, unit))}°${unit === 'fahrenheit' ? 'F' : 'C'}`
}

export function getTemperatureTier(celsius) {
  if (celsius <= 0) return { name: 'Frost', className: 'frost' }
  if (celsius <= 10) return { name: 'Cold', className: 'cold' }
  if (celsius <= 20) return { name: 'Mild', className: 'mild' }
  if (celsius <= 28) return { name: 'Warm', className: 'warm' }
  return { name: 'Hot', className: 'hot' }
}
