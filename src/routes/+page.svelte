<script>
  import { arrPokemon } from '../stores/pokestore';
  //console.log($arrPokemon);
  import PokemonCard from '../components/pokemonCard.svelte';

  let searchTerm = $state('');
  let filteredPokemon = $state([]);

  $effect(() => {

    console.log(searchTerm);

    if (searchTerm) {
        filteredPokemon = $arrPokemon.filter(pokemon =>
            pokemon.name.includes(searchTerm)
        );

    } else {
        filteredPokemon = [...$arrPokemon];
    }

  });
</script>

<svelte:head>
    <title>포켓몬 위키</title>
</svelte:head>

<h1 class="text-4xl text-center font-bold text-center my-8 underline">
  PokéWiki
</h1>

<style lang="postcss">
  @reference "tailwindcss";

  :global(html) {
    background-color: theme(--color-gray-100);
  }

</style>

<input 
  class="w-full rounded-md text-lg p-4 mb-8 border-2 border-gray-200" 
  type="text" 
  bind:value={searchTerm}
  placeholder="포켓몬 검색" />
  
<div class="grid gap-4 md:grid-cols-3 grid-cols-2">
  {#each filteredPokemon as pokemon}
    <PokemonCard pokemon={pokemon}/>
  {/each}
</div>

