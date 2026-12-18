import type {IStats} from "@/entity/IStats.ts";
import type {IDamage} from "@/entity/IDamage.ts";
import type {ILevelGrowth} from "@/entity/ILevelGrowth.ts";

export abstract class Character {

  private static currentId = 1;
  protected _id: number;
  protected _level: number = 1;
  protected _name: string;
  protected _stats: IStats;
  protected _growth: ILevelGrowth;
  protected _currentLifePoint: number;
  protected _totalKill: number = 0;

  protected constructor(
    name: string,
    stats: IStats,
    growth: ILevelGrowth,
  ) {
    this._id = Character.currentId;
    Character.currentId++;
    this._name = name;
    this._stats = stats;
    this._growth = growth;
    this._currentLifePoint = this._stats.lifePoint;
  }

  get id(): number {
    return this._id;
  }

  set id(value: number) {
    this._id = value;
  }

  get level(): number {
    return this._level;
  }

  set level(value: number) {
    this._level = value;
  }

  get name(): string {
    return this._name;
  }

  set name(value: string) {
    this._name = value;
  }

  get stats(): IStats {
    return this._stats;
  }

  set stats(value: IStats) {
    this._stats = value;
  }

  get currentLifePoint(): number {
    return this._currentLifePoint;
  }

  set currentLifePoint(value: number) {
    this._currentLifePoint = value;
  }

  get totalKill(): number {
    return this._totalKill;
  }

  set totalKill(value: number) {
    this._totalKill = value;
  }

  public isAlive(): boolean {
    return this._currentLifePoint > 0;
  }

  public attack(target: Character): IDamage {
    let damage: number = this.getRandomInBetween(this._stats.attackMin, this._stats.attackMax);
    const isCrit: boolean = this.roll(this._stats.criticalStrikeChance);
    if (isCrit) {
      damage *= (this._stats.criticalStrikePercent / 100);
    }

    damage = target.takeDamage(Math.floor(damage), this.isPiercedAttack());

    if (!target.isAlive()) {
      this.registerKill();
    }

    return {
      damage,
      isCrit
    };
  }

  private takeDamage(amount: number, isPiercedAttack: boolean): number {
    if (!isPiercedAttack) {
      amount -= (this._stats.defense + this.getDamageReduction());
    }
    amount = amount < 1 ? 1 : amount;
    this._currentLifePoint -= amount;

    if (this._currentLifePoint < 0) {
      this._currentLifePoint = 0;
    }

    return amount;
  }

  public registerKill(): void {
    this._totalKill++;

    if (this._totalKill === this._level) {
      this.levelUp();
      this._totalKill = 0;
    }
  }

  private levelUp(): void {
    this._level++;
    this.applyLevelBonus();
  }

  private applyLevelBonus(): void {
    this.addStats(this._growth.everyLevel);
    for (const milestone of this._growth.milestones) {
      if (this._level % milestone.every === 0) {
        this.addStats(milestone.bonus);
      }
    }
    this.heal(this._growth.heal);
  }

  private addStats(bonus: Partial<IStats>): void {
    for (const key of Object.keys(bonus) as (keyof IStats)[]) {
      const value: number = bonus[key] ?? 0;
      this._stats[key] += value;
      if (key === 'lifePoint') {
        this._currentLifePoint += value;
      }
    }
  }

  protected heal(amount: number): void {
    this._currentLifePoint = Math.min(this._stats.lifePoint, this._currentLifePoint + amount);
  }

  protected getRandomInBetween(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1) + min);
  }

  protected roll(chance: number): boolean {
    return this.getRandomInBetween(1, 100) <= chance;
  }

  protected isPiercedAttack(): boolean {
    return this.roll(this._stats.pierceChance);
  }

  protected getDamageReduction(): number {
    return this.roll(this._stats.blockChance) ? this._stats.blockAmount : 0;
  }

  public toString(): string {
    return this.name + " : " + this.constructor.name;
  }

}
