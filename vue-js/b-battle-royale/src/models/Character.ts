import { generateName } from '@/utils/generateName'
import type { IStats } from '../interface/IStats'

export abstract class Character {
  protected id: number
  protected name: string = generateName()
  protected stats: IStats
  protected level: number = 1
  protected TotalNumberofKills: number
  protected numberOfKillsSinceLastLevelUp: number
  protected health: number

  constructor(stats: IStats) {
    this.id = Math.floor(Math.random() * 100000000000000000)
    this.stats = stats
    this.TotalNumberofKills = 0
    this.numberOfKillsSinceLastLevelUp = 0
    this.health = stats.lifePoints
  }

  public getClassName(): string {
    return this.constructor.name
  }

  public getId(): number {
    return this.id
  }

  public getName(): string {
    return this.name
  }

  public getStats(): IStats {
    return this.stats
  }

  public getLevel(): number {
    return this.level
  }

  public getTotalNumberofKills(): number {
    return this.TotalNumberofKills
  }

  public getNumberOfKillsSinceLastLevelUp(): number {
    return this.numberOfKillsSinceLastLevelUp
  }

  public getHealth(): number {
    return this.health
  }

  public setName(name: string): void {
    this.name = name
  }

  public setStats(stats: IStats): void {
    this.stats = stats
  }

  public levelUp(): void {
    this.resetKillsSinceLastLevelUp()
    this.applyLevelBonus()
  }

  public setHealth(health: number): void {
    this.health = health
  }

  public incrementKills(): void {
    this.TotalNumberofKills++
  }

  public incrementKillsSinceLastLevelUp(): void {
    this.numberOfKillsSinceLastLevelUp++
  }

  public resetKillsSinceLastLevelUp(): void {
    this.numberOfKillsSinceLastLevelUp = 0
  }

  public isAlive(): boolean {
    return this.health > 0
  }

  public takeDamage(amount: number, isPiercing: boolean): number {
    let damageTaken = amount
    if (isPiercing) {
      this.health -= damageTaken
    } else {
      damageTaken = Math.max(amount - Math.floor(this.stats.defense), 0)
      this.health -= damageTaken
    }
    if (this.health < 0) {
      this.health = 0
    }
    return damageTaken
  }

  protected rollDamage(): number {
    const randomDamage =
      Math.floor(Math.random() * (this.stats.attackMax - this.stats.attackMin + 1)) +
      this.stats.attackMin
    return randomDamage
  }

  protected isCriticalStrike(): boolean {
    return Math.random() * 100 < this.stats.criticalStrikeChance
  }

  protected isPiercingStrike(): boolean {
    return false
  }
  
  public calculateDamage(isCrit: boolean): number {
    const randomDamage = this.rollDamage()
    const damage = isCrit ? randomDamage * (this.stats.criticalStrikePercent / 100) : randomDamage
    return damage
  }

  public attack(target: Character): { damage: number; isCrit: boolean } {
    const isCrit = this.isCriticalStrike()
    const damage = this.calculateDamage(isCrit)
    target.takeDamage(damage, this.isPiercingStrike())
    return { damage, isCrit }
  }

  public registerKill(target: Character): void {
    if (!target.isAlive()) {
      this.incrementKills()
      this.incrementKillsSinceLastLevelUp()

      if (this.numberOfKillsSinceLastLevelUp >= this.level) {
        this.levelUp()
      }
    }
  }

  public applyLevelBonus(): void {
    this.level++
  }
}
