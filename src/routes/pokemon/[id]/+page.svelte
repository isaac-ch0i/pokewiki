<script>
    import { arrPokemon } from "../../../stores/pokestore.js";

    let { data } = $props();

    const { pokemon } = data;

    const typeColors = {
    normal: 'bg-gray-400',

    grass: 'bg-green-500',

    fire: 'bg-red-500',

    water: 'bg-blue-500',

    electric: 'bg-yellow-300 text-black',

    ice: 'bg-cyan-300 text-black',

    fighting: 'bg-orange-700',

    poison: 'bg-purple-500',

    ground: 'bg-amber-700',

    flying: 'bg-sky-300 text-black',

    psychic: 'bg-pink-600',

    bug: 'bg-lime-500',

    rock: 'bg-yellow-700',

    ghost: 'bg-violet-700',

    dragon: 'bg-indigo-800',

    dark: 'bg-stone-800',

    steel: 'bg-slate-400 text-black',

    fairy: 'bg-pink-300 text-black'
    };
</script>


<div class="max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl p-10 my-10">

    <div class="flex flex-col items-center">

        <img
            class="h-52 w-52 drop-shadow-2xl"
            src={pokemon.sprites.front_default}
            alt={pokemon.name}
        />

        <h1 class="text-5xl font-bold mt-4">
            {$arrPokemon[pokemon.id - 1]?.name}
        </h1>

        <h2 class="text-2xl text-gray-500 mt-2">
            {pokemon.name}
        </h2>

        <div class="flex gap-3 mt-6">
            {#each pokemon.types as type}
                <span
                    class={`${
                        typeColors[type.type.name] || 'bg-gray-400'
                    } text-white px-5 py-2 rounded-full font-bold`}
                >
                    {type.type.name}
                </span>
            {/each}
        </div>

        <div class="flex gap-10 mt-8 text-xl">

            <div class="text-center">
                <p class="font-bold">키</p>
                <p>{(pokemon.height / 10).toFixed(1)}m</p>
            </div>

            <div class="text-center">
                <p class="font-bold">무게</p>
                <p>{(pokemon.weight / 10).toFixed(1)}kg</p>
            </div>

        </div>

        <div class="bg-gray-100 rounded-2xl p-6 mt-10 w-full">

            <h3 class="text-2xl font-bold mb-4">
                도감 설명
            </h3>

            <p class="text-lg leading-9 text-center">
                {data.description}
            </p>

        </div>

    </div>

</div>