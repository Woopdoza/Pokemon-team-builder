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
    img: data.sprites.front_default,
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
        card.className = "bg-slate-800 rounded-xl p-4";

        card.innerHTML =
        '<img src="' + pokemon.img + '" class="w-20 mx-auto">'+
        '<p class="font-bold capitalize">' + pokemon.name + '</p>' +
        '<p class ="text-sm text-slate-400">' + pokemon.types + '</p>';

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