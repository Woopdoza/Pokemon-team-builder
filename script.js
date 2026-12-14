let current = null;
async function searchPokemon() {
const name = document.getElementById("search").value.toLowerCase().trim();
if( name === "") return; 

const responce = await 
fetch("https://pokeapi.co/api/v2/pokemon/" + name);}
