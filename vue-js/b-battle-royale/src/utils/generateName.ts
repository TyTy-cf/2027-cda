export function generateName(): string {
  const adjectives = [
    'Brave',
    'Cunning',
    'Mighty',
    'Wise',
    'Fierce',
    'Noble',
    'Swift',
    'Fearless',
    'Valiant',
    'Bold',
  ]

  const nouns = ['dude', 'bonhomme', 'noob', 'student', 'knight']

  const randomAdjective = adjectives[Math.floor(Math.random() * adjectives.length)]
  const randomNoun = nouns[Math.floor(Math.random() * nouns.length)]
  return `${randomAdjective} ${randomNoun}`
}
