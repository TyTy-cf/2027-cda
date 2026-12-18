import {Character} from "@/entity/Character.ts";

export class Paladin extends Character {

  private static readonly KILL_HEAL_PERCENT = 9;

  constructor(name: string) {
    super(name, {
      lifePoint: 111,
      attackMin: 14,
      attackMax: 20,
      defense: 6,
      criticalStrikeChance: 6,
      criticalStrikePercent: 150,
      pierceChance: 0,
      blockChance: 16,
      blockAmount: 4
    }, {
      everyLevel: {lifePoint: 3, attackMin: 2, attackMax: 2, blockChance: 1},
      milestones: [
        {every: 4, bonus: {defense: 1}}
      ],
      heal: 8
    });
  }

  registerKill(): void {
    super.registerKill();
    this.heal(Math.floor(this._stats.lifePoint * Paladin.KILL_HEAL_PERCENT / 100));
  }

}
