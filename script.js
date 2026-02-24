const btn = document.getElementById('btn_buscar');
const nome = document.getElementById('nome');
const buscarPokemon = document.getElementById('buscarPokemon');
const image = document.getElementById('img');

const fetchApi = async (value) => {
  try{
    const resp = await fetch(`https://pokeapi.co/api/v2/pokemon/${value.toUpperCase()}`);
    if(!resp.ok){
      nome.textContent = 'Não encontrado';
      image.src = '';
      return;
    }

    const data = await resp.json();
    nome.textContent = data.name.toUpperCase();
    image.src = data.sprites.front_default;

  }catch(erro){
    console.log('Deu erro: ', erro);
    nome.textContent = 'Erro na busca'
  }
}

btn.addEventListener('click', () => {
  const value = buscarPokemon.value.trim();
  if(value !== ''){
    fetchApi (value);
  }else{
    nome.textContent = 'Nome ou ID do Pokémon'
    image.src = '';
  }
})