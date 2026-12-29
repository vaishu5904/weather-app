import assert from 'node:assert/strict'
import test from 'node:test'
import {
  convertTemperature,
  formatTemperature,
  getTemperatureTier,
} from './weatherFormatting.js'

test('temperature tiers cover each threshold and its boundary', () => {
  const cases = [
    [-1, 'Frost', 'frost'],
    [0, 'Frost', 'frost'],
    [1, 'Cold', 'cold'],
    [10, 'Cold', 'cold'],
    [11, 'Mild', 'mild'],
    [20, 'Mild', 'mild'],
    [21, 'Warm', 'warm'],
    [28, 'Warm', 'warm'],
    [29, 'Hot', 'hot'],
  ]

  for (const [temperature, name, className] of cases) {
    assert.deepEqual(getTemperatureTier(temperature), { name, className })
  }
})

test('temperature conversion and formatting handle Celsius and Fahrenheit', () => {
  assert.equal(convertTemperature(0, 'fahrenheit'), 32)
  assert.equal(convertTemperature(100, 'fahrenheit'), 212)
  assert.equal(convertTemperature(20, 'celsius'), 20)
  assert.equal(formatTemperature(20, 'fahrenheit'), '68°F')
  assert.equal(formatTemperature(20.4, 'celsius'), '20°C')
})
