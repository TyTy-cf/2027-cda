<script setup lang="ts">

import {Warrior} from "@/entity/Warrior.ts";
import {Rogue} from "@/entity/Rogue.ts";
import {Mage} from "@/entity/Mage.ts";
import {Paladin} from "@/entity/Paladin.ts";
import type {Character} from "@/entity/Character.ts";
import {FightSimulator} from "@/entity/FightSimulator.ts";

let first1 = new FightSimulator(Warrior);
first1 = new FightSimulator(Mage);
first1 = new FightSimulator(Rogue);
first1 = new FightSimulator(Paladin);

// const className = [Warrior, Mage, Rogue, Paladin];
// const names: string[] = [
//   "Stéphane",
//   "Pierre",
//   "Yvo",
//   "Nesrine",
//   "Antoine",
//   "Brice",
//   "Quentin",
//   "Yassine",
//   "Aureo",
//   "Kevin"
// ]
//
// const heroes: Character[] = [];
//
// for (const name of names) {
//   const rand: number = Math.floor(Math.random() * 4);
//   if (className[rand]) {
//     const hero: Character = new className[rand](name);
//     console.log(hero.toString());
//     heroes.push(hero);
//   }
// }



</script>

<template>

</template>

<style scoped>

</style>
