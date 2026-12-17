<script lang="ts">
import { defineComponent } from 'vue';
import PokeballSpinner from "@/PokeballSpinner.vue";    
import type { IPokemon } from "@/interfaces/IPokemon.ts";
import { fetchUrl } from "@/services/utils.ts";

export default defineComponent({
  name: "PokemonDetail",
  components: {PokeballSpinner},
  emits: ["resetPokemon"],
  props: {
    url: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      pokemon: null as IPokemon|null,
      selectedPokemon: null as IPokemon|null
    }
  },
  created(): void {
    fetchUrl<IPokemon>(this.url)
      .then((pokemon: IPokemon) => {
        this.pokemon = pokemon;
      });
  }
}); 

</script>

