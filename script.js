let current = null;
async function searchPokemon() {
const name = document.getElementById("search").value.toLowerCase().trim();
if( name === "") return; 

const responce = await 
fetch("https://pokeapi.co/api/v2/pokemon/" + name);
if(!responce.ok){
    document.getElementById("message").textContent = "Couldn't find the one";
    document.getElementById("result").classList.add("hidden");
    return;
}
const data = await responce.json();

current = {
    name: data.name,
    img: data.sprite.front_default,
    types: data.types.map(function(t){
        return t.type.name;
    }).join(" / ")
};
document.getElementById("message").textContent = "";
document.getElementById("result-img").src = current.img;
document.getElementById("result-name").textContent = current.name;
document.getElementById("result-types").textContent = current.types;
document.getElementById("result").classList.remove("hidden");
}
document.getElementById("search-btn").addEventListener("click",searchPokemon);
