const typeColors = {
    normal: "bg-stone-400", fire: "bg-orange-500", water: "bg-blue-500",
    grass: "bg-green-500", electric: "bg-yellow-400", ice: "bg-cyan-300",
    fighting: "bg-red-700", poison: "bg-purple-500", ground: "bg-amber-600",
    flying: "bg-indigo-300", psychic: "bg-pink-500", bug: "bg-lime-500",
    rock: "bg-yellow-700", ghost: "bg-violet-700", dragon: "bg-indigo-600",
    dark: "bg-stone-700", steel: "bg-slate-400", fairy: "bg-pink-300"
};
const weaknesses = {
    normal: ["fighting"],
    fire: ["water", "ground", "rock"],
    water: ["electric", "grass"],
    grass: ["fire", "ice", "poison", "flying", "bug"],
    electric: ["ground"],
    ice: ["fire", "fighting", "rock", "steel"],
    fighting: ["flying", "psychic", "fairy"],
    poison: ["ground", "psychic"],
    ground: ["water", "grass", "ice"],
    flying: ["electric", "ice", "rock"],
    psychic: ["bug", "ghost", "dark"],
    bug: ["fire", "flying", "rock"],
    rock: ["water", "grass", "fighting", "ground", "steel"],
    ghost: ["ghost", "dark"],
    dragon: ["ice", "dragon", "fairy"],
    dark: ["fighting", "bug", "fairy"],
    steel: ["fire", "fighting", "ground"],
    fairy: ["poison", "steel"]
};
function rateTeam(){
    const box = document.getElementById("rating");

    if(team.length === 0){
        box.classList.add("hidden");
        return;
    }
    const allTypes = [];
    team.forEach(function (p) {
        p.types.split(" / ").forEach(function (t) {
            if(!allTypes.includes(t)) allTypes.push(t);
        });
    });
 const weakCount = {};
 team.forEach(function (p) {
    const myWeaknesses = [];
    p.types.split(" / ").forEach(function (t) {
        weaknesses[t].forEach(function (w) {
            if(!myWeaknesses.includes(w)) myWeaknesses.push(w);
        });
    });
    myWeaknesses.forEach(function (w) {
        weakCount[w] = (weakCount[w] || 0) + 1;
    });
 });
    const problems = Object.keys(weakCount).filter(function (w) {
        return weakCount[w] >= 3;
    });
    let score = 40 + allTypes.length * 6 + team.length * 3 - problems.length * 12;
    score = Math.max(0, Math.min(100, score));

    let grade = "F";
    if(score >= 90) grade ="S";
    else if (score >= 75) grade = "A";
    else if (score >= 60) grade = "B";
    else if(score >= 45) grade = "C";
    else if(score >= 30) grade = "D";

    let html = '<p class="text-3xl font-bold">Rating: ' + grade + ' (' + score + '/100)</p>';
    html += '<p class="mt-2">Types covered: ' + typeBadges(allTypes.join(" / ")) + '</p>';
    
    if(problems.length > 0){
        html += '<p class="mt-2 text-yellow-300">⚠️ BIG WEAKNESSES: ' +  typeBadges(problems.join(" / ")) + '</p>';
    }
    else{
        html += '<p class="mt-2 text-green-300">✅ NO BIG SHARED WEAKNESSES!</p>';
    }
    box.innerHTML = html;
    box.classList.remove("hidden");
}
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


let allNames =[];
async function loadNames() {
    const response = await
    fetch("https://pokeapi.co/api/v2/pokemon?limit=1025");
    const data = await response.json();
    allNames = data.results.map(function (p){
        return p.name;
    });
    const list = document.getElementById("poke-list");
    allNames.forEach(function (name){
        const option = document.createElement("option");
        option.value = name;
        list.appendChild(option);
    });
    renderCatalog();
}
function renderCatalog(){
    const range = document.getElementById("catalog-gen").value.split("-");
    const min = Number(range[0]);
    const max = Number(range[1]);

    const catalog = document.getElementById("catalog");
    catalog.innerHTML = "";

    for(let id = min; id <= max; id++){
        const name = allNames[id -1];
        const tile = document.createElement("button");
        tile.className = "bg-white/10 hover:bg-white/30 rounded-lg p-1 transition";
        tile.innerHTML = '<img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/' + id + '.png" loading="lazy" class="w-16 mx-auto">' +
        '<p class="text-xs capitalize truncate">' + name + '</p>';
        tile.addEventListener("click", async function(event){
            document.getElementById("search").value = name;
            await searchPokemon();
            if(event.shiftKey){
                addToTeam();
            }
            else{
                 window.scrollTo({top: 0, behavior: "smooth"});
            }
        });
        catalog.appendChild(tile);
    }
}
loadNames();

let current = null;
async function searchPokemon() {
const name = document.getElementById("search").value.toLowerCase().trim();
if( name === "") return; 
const message = document.getElementById("message");
message.innerHTML = "";
const responce = await
fetch("https://pokeapi.co/api/v2/pokemon/" + name);
if(!responce.ok){
    const close = allNames.filter(function (n){
        return n.startsWith(name.slice(0,3));
    }).slice(0,3);
    if(close.length > 0){
        message.textContent = "Couldnt find that one. Did you mean: ";
        close.forEach(function(suggestion){
            const btn = document.createElement("button");
            btn.textContent = suggestion;
            btn.className = "bg-yellow-300 text-black font-bold capitalize px-3 py-1 rounded-full mx-1 mt-2";

            btn.addEventListener("click", function(){
                document.getElementById("search").value=suggestion;
                searchPokemon();
            });
            message.appendChild(btn);
        });
    }
    else{
        document.getElementById("message").textContent = "Couldnt find that one :(";
    }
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

let team = JSON.parse(localStorage.getItem("team")) || [];

function addToTeam(){
    if(current === null) return;

    if(team.length >= 6){
        document.getElementById("message").textContent = "Your team in full! (max 6)";
        return;
    }
    const alreadyOnTeam = team.some(function(p){
        return p.name === current.name;
    });
    if(alreadyOnTeam){
        document.getElementById("message").textContent = current.name + " is already on your team !! :p";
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
    rateTeam();
    localStorage.setItem("team", JSON.stringify(team));
}

document.getElementById("add-btn").addEventListener("click", addToTeam);
document.getElementById("shiny-btn").addEventListener("click", toggleShiny);
document.getElementById("catalog-gen").addEventListener("change", renderCatalog);
document.getElementById("search").addEventListener("keydown", function (event){
    if(event.key ==="Enter"){
        searchPokemon();
    }
});
renderTeam();