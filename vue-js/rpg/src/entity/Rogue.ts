import {Character} from "@/entity/Character.ts";

export class Rogue extends Character {

  constructor(name: string) {
    super(name, {
      lifePoint: 93,
      attackMin: 14,
      attackMax: 20,
      defense: 5,
      criticalStrikeChance: 29,
      criticalStrikePercent: 200,
      pierceChance: 0,
      blockChance: 0,
      blockAmount: 0
    }, {
      everyLevel: {attackMin: 2, attackMax: 2, criticalStrikeChance: 2},
      milestones: [
        {every: 3, bonus: {criticalStrikePercent: 10}}
      ],
      heal: 12
    });
  }

}
