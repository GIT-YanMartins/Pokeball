const PokeApi = {

};

function convertPokeApiDetailToPokemon (pokeDetail){
    const pokemon = new Pokemon();
    pokemon.name = pokeDetail.name;
    pokemon.number = pokeDetail.order;

    const types = pokeDetail.types.map((typeSlot) => typeSlot.type.name);
    const [type] = types;

    pokemon.types = types;
    pokemon.type = type;

    pokemon.photo =
        pokeDetail?.sprites?.other?.dream_world?.front_default ||
        pokeDetail?.sprites?.other?.['official-artwork']?.front_default ||
        pokeDetail?.sprites?.front_default ||
        '';

    return pokemon;
}
PokeApi.getPokemonDetail = (pokemon)=> {
    return fetch(pokemon.url)
    .then((response) => response.json())
    .then (convertPokeApiDetailToPokemon)
}

PokeApi.getPokemons = (offset = 0, limit = 200) => {
    const url = `https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`;
    return fetch(url)
        .then((response) => response.json())
        .then((jsonBody) => jsonBody.results)
        .then((pokemons) => pokemons.map(PokeApi.getPokemonDetail))
        .then((detailRequests) => Promise.all(detailRequests))
        .then((pokemonsDetails) => pokemonsDetails)
        .catch((error) => console.error(error))
        
};      

Promise.all([
    fetch('https://pokeapi.co/api/v2/pokemon/1/'),
    fetch('https://pokeapi.co/api/v2/pokemon/2/'),
    fetch('https://pokeapi.co/api/v2/pokemon/3/'),
    fetch('https://pokeapi.co/api/v2/pokemon/4/'),
    fetch('https://pokeapi.co/api/v2/pokemon/5/'),
] )
    .then((results) => {
        console.log(results);
    });