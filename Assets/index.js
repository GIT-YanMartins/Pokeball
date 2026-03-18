const loadMoreButton  = document.getElementById('loadMoreButton')
const limit = 5
let offset= 0;

function convertePokemonToHtml(pokemon){
    return `
  <li class="pokemon ${pokemon.type}">

                <section class="pokebox">
                <span class="name">${pokemon.name}</span>
                <span class="number">#${String(pokemon.number)}</span>
                </section>

                <div class="detail">
                
                <ol class="types">
                    ${pokemon.types.map((type) => `<li class="type ${type}">${type}</li>`).join('')}
                </ol>
                <img src="${pokemon.photo}" alt="${pokemon.name}">
                </div>
            </li>

    `
}

const pokemonList = document.getElementById('pokemonList')

loadPokemonItems(offset, limit)
function loadPokemonItems(offset, limit){
    PokeApi.getPokemons(offset, limit).then((pokemons = []) => {
      const newHtml = pokemons.map(convertePokemonToHtml).join('')
      pokemonList.innerHTML += newHtml
    })
}
  loadMoreButton.addEventListener('click', ()=>{
    offset += limit
    loadPokemonItems(offset, limit)
  })


/*
 PASSO A PASSO DA CONSTRUÇÃO A PARTIR DE fetch(url)
 ------------------------------------------------

 fetch(url)
   → Envia uma requisição HTTP GET para a URL da PokeAPI.
   → Retorna uma Promise que resolve com um objeto Response (resposta bruta do servidor).

 .then((response) => response.json())
   → Recebe o objeto Response do passo anterior.
   → response.json() lê o corpo da resposta e o converte de texto JSON para objeto JavaScript.
   → Retorna uma nova Promise que resolve com esse objeto (ex.: { count, next, previous, results }).

 .then((jsonBody) => jsonBody.results)
   → Recebe o corpo já parseado (jsonBody).
   → Extrai apenas a propriedade results, que é o array de pokémons retornado pela API.
   → O valor passado adiante é esse array (lista de objetos com name e url de cada pokémon).

 .then((pokemons) => { ... })
   → Recebe o array de pokémons (results).
   → Percorre o array com for e, para cada pokemon, concatena no DOM o HTML gerado por
     convertePokemonToHtml(pokemon), inserindo no elemento pokemonList (innerHTML +=).

 .catch((error) => console.error(error))
   → Se qualquer Promise da cadeia falhar (erro de rede, JSON inválido, etc.),
     o fluxo cai aqui e o erro é registrado no console.
 */