import { Character } from './Character'
import type { IStats } from '../interface/IStats'

export class Warrior extends Character {
  stats: IStats = {
    lifePoints: 130,
    attackMin: 12,
    attackMax: 18,
    defense: 7,
    criticalStrikeChance: 6,
    criticalStrikePercent: 150,
  }

  constructor(stats: IStats) {
    super(stats)
  }

  public applyLevelBonus(): void {
    super.applyLevelBonus()
    this.stats.lifePoints += 20
    this.stats.attackMin += 2
    this.stats.attackMax += 2
    this.stats.defense += 0.5
    this.stats.criticalStrikeChance += 0.5
  }
}
