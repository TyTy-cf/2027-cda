import test from 'node:test'
import assert from 'node:assert/strict'
import { calculateStat, statRange, evLimit, natures } from '../src/utils/statCalculator.ts'

test('Level 50 Modest Ivysaur with 4 HP, 252 Sp. Atk and 252 Speed EVs', () => {
  const nature = natures.find((n) => n.name === 'Modest')
  assert.equal(nature.up, 'special-attack')
  assert.equal(nature.down, 'attack')
  assert.deepEqual(
    [
      [60, 4, 0],
      [62, 0, -1],
      [63, 0, 0],
      [80, 252, 1],
      [80, 0, 0],
      [60, 252, 0],
    ].map(([base, ev, modifier], i) =>
      calculateStat(i === 0 ? 'hp' : 'other', base, 50, 31, ev, modifier),
    ),
    [136, 73, 83, 145, 100, 112],
  )
})
test('All 25 Natures, with five neutral and 20 distinct modifiers', () => {
  assert.equal(new Set(natures.map((n) => n.name)).size, 25)
  assert.equal(natures.filter((n) => !n.up && !n.down).length, 5)
  assert.equal(new Set(natures.filter((n) => n.up).map((n) => n.up + n.down)).size, 20)
})
test('EV caps and rounding', () => {
  assert.equal(evLimit(5), 255)
  assert.equal(evLimit(6), 252)
  assert.equal(
    calculateStat('speed', 60, 100, 31, 255, 0),
    calculateStat('speed', 60, 100, 31, 252, 0),
  )
  assert.equal(calculateStat('speed', 60, 100, 31, 3, 0), 156)
})
test('HP exception and battle ranges', () => {
  assert.equal(statRange('hp', 1, 100), '1')
  assert.equal(statRange('hp', 45, 50), '105–152')
  assert.equal(statRange('attack', 49, 100), '92–216')
})
