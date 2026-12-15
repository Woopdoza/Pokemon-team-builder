const typeColors = {
    normal: "bg-stone-400", fire: "bg-orange-500", water: "bg-blue-500",
    grass: "bg-green-500", electric: "bg-yellow-400", ice: "bg-cyan-300",
    fighting: "bg-red-700", poison: "bg-purple-500", ground: "bg-amber-600",
    flying: "bg-indigo-300", psychic: "bg-pink-500", bug: "bg-lime-500",
    rock: "bg-yellow-700", ghost: "bg-violet-700", dragon: "bg-indigo-600",
    dark: "bg-stone-700", steel: "bg-slate-400", fairy: "bg-pink-300"
};
function typeBadges(types){
    return types.split(" / ").map(function (t) {
        return '<span class="' + typeColors[t] + ' text-white text-xs font-bold uppercase px-2 py-1 rounded-full mx-1">' + t + '</span>';
    }).join("");
}
let showShiny = false;

function toggleShiny(){
    showShiny = !showShiny;
    document.getElementById("shiny-btn").textContent = showShiny ? "✨ Shiny: ON" :
    "✨ Shiny: OFF";
    renderTeam();
    if(current){
        document.getElementById("result-img").src = showShiny ? current.shiny : current.img;
    }
}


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
    shiny: data.sprites.front_shiny,
    img: data.sprites.front_default,
    types: data.types.map(function(t){
        return t.type.name;
    }).join(" / ")
};
document.getElementById("message").textContent = "";
document.getElementById("result-img").src = showShiny ? current.shiny : current.img;
document.getElementById("result-name").textContent = current.name;
document.getElementById("result-types").innerHTML = typeBadges(current.types);
document.getElementById("result").classList.remove("hidden");
}
document.getElementById("search-btn").addEventListener("click",searchPokemon);

let team = [];

function addToTeam(){
    if(current === null) return;

    if(team.length >= 6){
        document.getElementById("message").textContent = "Your team in full! (max 6)";
        return;
    }
    team.push(current);
    renderTeam();
}
function renderTeam(){
    const teamDiv = document.getElementById("team");
    teamDiv.innerHTML = "";

    team.forEach(function(pokemon, index){
        const card = document.createElement("div");
        card.className = "bg-white text-black rounded-2xl p-4 border-4 border-red-600 shadow-lg hover:-translate-y-1 transition";

        card.innerHTML =
        '<img src="'+(showShiny ? pokemon.shiny : pokemon.img) + '" class ="w-20 mx-auto">'+
        '<p class="font-bold capitalize">' + pokemon.name + '</p>' +
        '<div class ="mt-1">' + typeBadges(pokemon.types) + '</div>'

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.className = "bg-red-500 text-sm px-3 py-1 rounded mt-2";

        removeBtn.addEventListener("click", function(){
            team.splice(index, 1);
            renderTeam();
        });
        card.appendChild(removeBtn);
        teamDiv.appendChild(card);
    });
    document.getElementById("team-count").textContent = team.length;
}

document.getElementById("add-btn").addEventListener("click", addToTeam);
document.getElementById("shiny-btn").addEventListener("click", toggleShiny);