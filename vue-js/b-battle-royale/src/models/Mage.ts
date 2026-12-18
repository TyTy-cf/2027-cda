import { Character } from './Character'
import type { IStats } from '../interface/IStats'

export class Mage extends Character {
  stats: IStats = {
    lifePoints: 80,
    attackMin: 24,
    attackMax: 32,
    defense: 2,
    criticalStrikeChance: 10,
    criticalStrikePercent: 150,
  }

  constructor(stats: IStats) {
    super(stats)
  }

  public applyLevelBonus(): void {
    super.applyLevelBonus()
    this.stats.lifePoints += 8
    this.stats.attackMin += 4
    this.stats.attackMax += 4
    this.stats.defense += 0.25
    this.stats.criticalStrikeChance += 1
  }

  protected override isPiercingStrike(): boolean {
    const ignoreDefenseChance = Math.min(0.03 * this.level, 1)
    return Math.random() < ignoreDefenseChance
  }
}
