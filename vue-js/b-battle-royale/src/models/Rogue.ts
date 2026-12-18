import { Character } from './Character'
import type { IStats } from '../interface/IStats'

export class Rogue extends Character {
  stats: IStats = {
    lifePoints: 90,
    attackMin: 14,
    attackMax: 20,
    defense: 4,
    criticalStrikeChance: 20,
    criticalStrikePercent: 200,
  }

  constructor(stats: IStats) {
    super(stats)
  }

  public applyLevelBonus(): void {
    super.applyLevelBonus()
    this.stats.lifePoints += 10
    this.stats.attackMin += 3
    this.stats.attackMax += 3
    this.stats.defense += 0.33
    this.stats.criticalStrikeChance += (1 + 0.1 * this.level)
  }

}
