let btn = document.querySelector("#find")
let card = document.querySelector("#card")
let pokemon = "pikachu"

async function afiseazaPokemon(pokemon){
    let raspuns = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`)
    let date = await raspuns.json()
    
    console.log(date)

    card.innerHTML = `<div id="pokeNr">#${date.id}</div>
                <img id="img" src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${date.id}.svg">
                <div id="name">${date.name}</div>
                <div id="test"></div>
                <hr id="nothing">
                <h2 id="abt">ABOUT</h3>
                <div id="abtInfo">
                    <div class="info">
                        <div id="weight">
                            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M240-200h480l-57-400H297l-57 400Zm240-480q17 0 28.5-11.5T520-720q0-17-11.5-28.5T480-760q-17 0-28.5 11.5T440-720q0 17 11.5 28.5T480-680Zm113 0h70q30 0 52 20t27 49l57 400q5 36-18.5 63.5T720-120H240q-37 0-60.5-27.5T161-211l57-400q5-29 27-49t52-20h70q-3-10-5-19.5t-2-20.5q0-50 35-85t85-35q50 0 85 35t35 85q0 11-2 20.5t-5 19.5ZM240-200h480-480Z"/></svg>
                            <p id="w">${date.weight} Kg</p>

                        </div>

                        <p class="a">Weight</p>
                    
                    </div>
                    <hr class="line">
                    <div class="info">
                        <div id="weight">
                            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M160-240q-33 0-56.5-23.5T80-320v-320q0-33 23.5-56.5T160-720h640q33 0 56.5 23.5T880-640v320q0 33-23.5 56.5T800-240H160Zm0-80h640v-320H680v160h-80v-160h-80v160h-80v-160h-80v160h-80v-160H160v320Zm120-160h80-80Zm160 0h80-80Zm160 0h80-80Zm-120 0Z"/></svg>
                            <p id="w">${date.height} m</p>
                        </div>
                        <p class="a">Height</p>

                    </div>
                    <hr class="line">
                    <div class="info">
                        <div id="weight">
                            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="m280-80 160-300-320-40 480-460h80L520-580l320 40L360-80h-80Zm222-247 161-154-269-34 63-117-160 154 268 33-63 118Zm-22-153Z"/></svg>
                            <p id="w">${date.abilities[0].ability.name}</p>
                        </div>
                        <p class="a">Abilities</p>
                        
                    </div>
                </div>
                <h1 class="text1">Basic Statistics</h1>
                <div id="statInfo">
                    <div class="stat">
                        <h>HP</h>
                        <hr class="e">
                        <h>${date.stats[0].base_stat}</h>
                        <progress value="35", max="200", min="0" id="prg1"></progress>
                    </div>

                    <div class="stat">
                        <h>ATK</h>
                        <hr class="e">
                        <h>${date.stats[1].base_stat}</h>
                        <progress value="35", max="200", min="0" id="prg2"></progress>
                    </div>

                    <div class="stat">
                        <h>DEF</h>
                        <hr class="e">
                        <h>${date.stats[2].base_stat}</h>
                        <progress value="35", max="200", min="0" id="prg3"></progress>
                    </div>

                    <div class="stat">
                        <h>SATK</h>
                        <hr class="e">
                        <h>${date.stats[3].base_stat}</h>
                        <progress value="35", max="200", min="0" id="prg4"></progress>
                    </div>

                    <div class="stat">
                        <h>SDEF</h>
                        <hr class="e">
                        <h>${date.stats[4].base_stat}</h>
                        <progress value="35", max="200", min="0" id="prg5"></progress>
                    </div>

                    <div class="stat">
                        <h>SPD</h>
                        <hr class="e">
                        <h>${date.stats[5].base_stat}</h>
                        <progress value="35", max="200", min="0" id="prg6"></progress>
                    </div>

                </div>`

}

btn.addEventListener("click" ,() => {
    let input = document.querySelector("#srch")
    afiseazaPokemon(input.value)
    input.value = ''
    card.style.display = "flex"
})