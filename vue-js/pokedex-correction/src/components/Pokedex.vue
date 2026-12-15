<script lang="ts">
import { defineComponent, type PropType } from "vue";
import {IPokemon} from "@/interfaces/IPokemon";
export default defineComponent({
  name: "Pokedex",
  data () {
    return{
      pokemons: [] as IPokemon[],
    }
  };

  created(){
    fetch("https://pokeapi.co/api/v2/pokemon")

  }
});

<template>


  <template/>
