import test from 'node:test'
import assert from 'node:assert/strict'
import { available, battleStat, itemNames } from '../src/utils/items.ts'

test('item list is unique and filters introductions', () => {
  assert.equal(new Set(itemNames).size, itemNames.length)
  for (const [item, gen] of [
    ['choice-band', 3],
    ['choice-specs', 4],
    ['eviolite', 5],
    ['assault-vest', 6],
    ['heavy-duty-boots', 8],
    ['clear-amulet', 9],
  ]) {
    assert.equal(available(item, gen - 1), false)
    assert.equal(available(item, gen), true)
  }
})
test('Choice items round down and only affect their own stat', () => {
  for (const [item, stat] of [
    ['choice-band', 'attack'],
    ['choice-specs', 'special-attack'],
    ['choice-scarf', 'speed'],
  ]) {
    assert.equal(battleStat(item, 'ivysaur', 9, stat, 101), 151)
    assert.equal(battleStat(item, 'ivysaur', 9, 'hp', 101), 101)
  }
  assert.equal(battleStat('choice-specs', 'ivysaur', 3, 'special-attack', 101), 101)
})
test('Eviolite checks species and generation', () => {
  for (const name of ['defense', 'special-defense']) {
    assert.equal(battleStat('eviolite', 'ivysaur', 9, name, 100), 150)
    assert.equal(battleStat('eviolite', 'venusaur', 9, name, 100), 100)
    assert.equal(battleStat('eviolite', 'primeape', 8, name, 100), 100)
    assert.equal(battleStat('eviolite', 'primeape', 9, name, 100), 150)
  }
})
test('species-specific items, speed penalties and indirect effects', () => {
  assert.equal(battleStat('light-ball', 'pikachu', 3, 'attack', 81), 81)
  assert.equal(battleStat('light-ball', 'pikachu', 4, 'attack', 81), 162)
  assert.equal(battleStat('thick-club', 'cubone', 6, 'attack', 81), 162)
  assert.equal(battleStat('iron-ball', 'ivysaur', 9, 'speed', 81), 40)
  for (const item of ['life-orb', 'leftovers', 'focus-sash', ''])
    assert.equal(battleStat(item, 'ivysaur', 9, 'attack', 81), 81)
})
