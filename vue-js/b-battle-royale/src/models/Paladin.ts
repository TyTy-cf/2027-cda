import { Character } from './Character'
import type { IStats } from '../interface/IStats'

export class Paladin extends Character {
  stats: IStats = {
    lifePoints: 115,
    attackMin: 11,
    attackMax: 17,
    defense: 6,
    criticalStrikeChance: 6,
    criticalStrikePercent: 150,
  }

  constructor(stats: IStats) {
    super(stats)
  }

  public applyLevelBonus(): void {
    super.applyLevelBonus()
    this.stats.lifePoints += 16
    this.stats.attackMin += 2
    this.stats.attackMax += 2
    this.stats.defense += 0.5
    this.stats.criticalStrikeChance += 0.5
  }

  public override takeDamage(amount: number, isPiercing: boolean): number {
    const reductionChance = Math.min(0.03 * this.level, 1)
    const isReduced = Math.random() < reductionChance
    const damage = isReduced ? Math.max(amount - this.level, 0) : amount

    return super.takeDamage(damage, isPiercing)
  }

  public registerKill(target: Character): void {
    super.registerKill(target)

    if (!target.isAlive()) {
      const healAmount = Math.floor(this.stats.lifePoints * 0.15)
      this.health += healAmount
    }
  }
}
