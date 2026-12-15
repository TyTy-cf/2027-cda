

<script lang="ts">

import type { IPokemon } from "../interfaces/IPokemon"; 

export default defineComponent({
	name: 'PokemonCard',
    props: {
        url: {
            type: String,
            required: true
        }
    },
    data() {
        return {
            pokemon: {} as IPokemon,
        }
    }
})
</script>

<template>
</template>

