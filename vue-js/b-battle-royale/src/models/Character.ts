import { IStats } from '../interface/IStats'

abstract class Character {
  protected id: number
  protected name: string
  protected stats: IStats
  protected level: number = 1
  protected TotalNumberofKills: number
  protected numberOfKillsSinceLastLevelUp: number
  protected health: number

  constructor(id: number, name: string, stats: IStats) {
    this.id = id
    this.name = name
    this.stats = stats
    this.TotalNumberofKills = 0
    this.numberOfKillsSinceLastLevelUp = 0
    this.health = stats.lifePoints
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

  public takeDamage(amount: number): number {
    const damageAfterDefense = Math.max(amount - this.stats.defense, 0)
    this.health -= damageAfterDefense
    if (this.health < 0) {
      this.health = 0
    }
    return damageAfterDefense
  }

  protected rollDamage(): number {
    const randomDamage =
      Math.floor(Math.random() * (this.stats.attackMax - this.stats.attackMin + 1)) +
      this.stats.attackMin
    return randomDamage
  }

  protected isCriticalStrike(): boolean {
    return Math.random() < this.stats.criticalStrikeChance
  }

  public calculateDamage(): number {
    const randomDamage = this.rollDamage()
    const damage = this.isCriticalStrike()
      ? randomDamage * (this.stats.criticalStrikePercent / 100)
      : randomDamage
    return damage
  }

  public attack(target: Character): number {
    const damage = this.calculateDamage()
    target.takeDamage(damage)
    return damage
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
