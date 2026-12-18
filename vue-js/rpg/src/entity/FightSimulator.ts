import type {Character} from "@/entity/Character.ts";
import {Mage} from "@/entity/Mage.ts";
import {Warrior} from "@/entity/Warrior.ts";
import {Paladin} from "@/entity/Paladin.ts";
import {Rogue} from "@/entity/Rogue.ts";
import type {IDamage} from "@/entity/IDamage.ts";

export class FightSimulator {

  private mages: Mage[] = [];
  private warriors: Warrior[] = [];
  private paladins: Paladin[] = [];
  private rogues: Rogue[] = [];
  private fighter: Character;

  private debug: boolean = false;

  constructor(className: new (arg0: string) => Character) {
    for(let i = 0; i < 10000; i++) {
      if (className !== Mage) this.mages.push(new Mage('Mage-' + i));
      if (className !== Warrior) this.warriors.push(new Warrior('War-' + i));
      if (className !== Paladin) this.paladins.push(new Paladin('Pal-' + i));
      if (className !== Rogue) this.rogues.push(new Rogue('Rog-' + i));
    }

    this.fighter = new className('Main');
    if (className !== Mage) this.fight(this.mages, className, 'mages');
    if (className !== Warrior) this.fight(this.warriors, className, 'warriors');
    if (className !== Paladin) this.fight(this.paladins, className, 'paladins');
    if (className !== Rogue) this.fight(this.rogues, className, 'rogues');
  }

  private fight(characters: Character[], className: new (arg0: string) => Character, otherClassName: string): void {
    let win: number = 0;
    for (const character of characters) {
      if (this.debug) console.log("Fight between " + character.name + " vs " + this.fighter.name);
      while (this.fighter.isAlive() && character.isAlive()) {
        const starter = Math.floor(Math.random() * 2);
        let iDamageFighter: IDamage = {isCrit: false, damage: 0};
        let iDamageVs: IDamage = {isCrit: false, damage: 0};
        if (starter === 0) {
          if (this.debug) console.log("Fighter starts...");
          iDamageFighter = this.fighter.attack(character);
          if (character.isAlive()) iDamageVs = character.attack(this.fighter);
        } else {
          if (this.debug) console.log("Character starts...");
          iDamageVs = character.attack(this.fighter);
          if (this.fighter.isAlive()) iDamageFighter = this.fighter.attack(character);
        }
        if (this.debug) console.log(this.fighter.name + " attacks for " + iDamageFighter.damage + " (" + iDamageFighter.isCrit + ")");
        if (this.debug) console.log(character.name + " attacks for " + iDamageVs.damage + " (" + iDamageVs.isCrit + ")");
      }
      if (this.fighter.isAlive()) {
        if (this.debug) console.log("Fighter is the winner !");
        win++;
      } else {
        if (this.debug) console.log(character.name + " is the winner !");
      }
      this.fighter = new className('Main');
    }
    console.log("Winrate de " + this.fighter.constructor.name + " vs " + otherClassName + " : " + ((win / characters.length) * 100).toFixed(2) + "%");
  }

}
