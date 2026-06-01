export const prerender = true;

export async function entries() {
	return Array.from({ length: 151 }, (_, i) => ({
		id: `${i + 1}`
	}));
}

export async function load({ fetch, params }) {

    const id = params.id;

    // 포켓몬 기본 정보
    const pokemonUrl = `https://pokeapi.co/api/v2/pokemon/${id}`;

    const pokemonRes = await fetch(pokemonUrl);

    const pokemon = await pokemonRes.json();

    // 포켓몬 종족 정보
    const speciesUrl = `https://pokeapi.co/api/v2/pokemon-species/${id}`;

    const speciesRes = await fetch(speciesUrl);

    const species = await speciesRes.json();

    // 한국어 설명 찾기
    const koreanText = species.flavor_text_entries.find(
        entry => entry.language.name === 'ko'
    );

    // 줄바꿈 문자 제거
    const description = koreanText?.flavor_text.replace(/\f/g, ' ');

    return {
        pokemon,
        description
    };
}