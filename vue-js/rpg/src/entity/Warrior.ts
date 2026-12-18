import {Character} from "@/entity/Character.ts";

export class Warrior extends Character {

  constructor(name: string) {
    super(name, {
      lifePoint: 137,
      attackMin: 11,
      attackMax: 17,
      defense: 8,
      criticalStrikeChance: 5,
      criticalStrikePercent: 150,
      pierceChance: 0,
      blockChance: 0,
      blockAmount: 0
    }, {
      everyLevel: {lifePoint: 10, attackMin: 1, attackMax: 1},
      milestones: [
        {every: 2, bonus: {defense: 1}}
      ],
      heal: 22
    });
  }

}
