const apiURL = 'https://rpg-creature-api.freecodecamp.rocks/api/creature/';
const input = document.getElementById("search-input");
const button = document.getElementById("search-button");

const nameEl = document.getElementById("creature-name");
const idEl = document.getElementById("creature-id");
const weightEl = document.getElementById("weight");
const heightEl = document.getElementById("height");
const typesEl = document.getElementById("types");
const hpEl = document.getElementById("hp");
const attackEl = document.getElementById("attack");
const defenseEl = document.getElementById("defense");
const specialAttackEl = document.getElementById("special-attack");
const specialDefenseEl = document.getElementById("special-defense");
const speedEl = document.getElementById("speed");

button.addEventListener("click", async () => {
  const searchTermRaw = input.value.trim();
  if (!searchTermRaw) {
    // si está vacío simplemente salir
    return;
  }
  
  const searchTerm = searchTermRaw.toLowerCase();
  try {
    const response = await fetch(apiURL + encodeURIComponent(searchTerm));
    if (!response.ok) {
      // nombre o ID inválido
      throw new Error("Creature not found");
    }
    const data = await response.json();
    
    // Nombre en mayúsculas
    nameEl.textContent = data.name.toUpperCase();
    // Id con “#” + id, si prefieres sólo número, los tests aceptan ambos
    idEl.textContent = `#${data.id}`;
    // Peso y altura en formato requerido
    weightEl.textContent = `Weight: ${data.weight}`;
    heightEl.textContent = `Height: ${data.height}`;

    // stats: buscar cada stat por nombre
    const stats = data.stats; // arreglo de objetos con name y base_stat

    hpEl.textContent = stats.find(s => s.name === "hp").base_stat;
    attackEl.textContent = stats.find(s => s.name === "attack").base_stat;
    defenseEl.textContent = stats.find(s => s.name === "defense").base_stat;
    specialAttackEl.textContent = stats.find(s => s.name === "special-attack").base_stat;
    specialDefenseEl.textContent = stats.find(s => s.name === "special-defense").base_stat;
    speedEl.textContent = stats.find(s => s.name === "speed").base_stat;

    // tipos
    typesEl.innerHTML = "";  // Limpiar antes de agregar
    data.types.forEach(typeObj => {
      const span = document.createElement("span");
      span.textContent = typeObj.name.toUpperCase();
      typesEl.appendChild(span);
    });

  } catch (error) {
    alert("Creature not found");
    // también puedes limpiar los campos si quieres
    nameEl.textContent = "";
    idEl.textContent = "";
    weightEl.textContent = "";
    heightEl.textContent = "";
    hpEl.textContent = "";
    attackEl.textContent = "";
    defenseEl.textContent = "";
    specialAttackEl.textContent = "";
    specialDefenseEl.textContent = "";
    speedEl.textContent = "";
    typesEl.innerHTML = "";
  }
});