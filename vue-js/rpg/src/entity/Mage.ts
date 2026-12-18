import {Character} from "@/entity/Character.ts";

export class Mage extends Character {

  constructor(name: string) {
    super(name, {
      lifePoint: 75,
      attackMin: 24,
      attackMax: 32,
      defense: 2,
      criticalStrikeChance: 10,
      criticalStrikePercent: 150,
      pierceChance: 11,
      blockChance: 0,
      blockAmount: 0
    }, {
      everyLevel: {attackMin: 4, attackMax: 4, pierceChance: 1},
      milestones: [
        {every: 4, bonus: {defense: 1}}
      ],
      heal: 10
    });
  }

}
