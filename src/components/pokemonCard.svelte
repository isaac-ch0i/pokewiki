<script>
	let { pokemon } = $props();
</script>

<a class="p-6 bg-gray-100 shadow-sm hover : shadow-md flex flex-col items-center"
 href={`/pokemon/${pokemon.id}`}>
    <img class="h-40 w-40" src={pokemon.image} alt={pokemon.name}>
    <h2 class="text-2xl">{pokemon.id}. {pokemon.name}</h2>
</a>