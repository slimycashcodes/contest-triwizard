/* ================= CURSOR ================= */
const cursor = document.querySelector(".cursor");
document.addEventListener("mousemove", (e) => {
  cursor.style.left = `${e.clientX}px`;
  cursor.style.top = `${e.clientY}px`;
});

/* ================= DOM ================= */
const gobletBtn = document.getElementById("gobletBtn");
const againBtn = document.getElementById("againBtn");
const hero = document.getElementById("hero");
const result = document.getElementById("result");
const card = document.getElementById("championCard");
const loading = document.getElementById("loadingOverlay");

/* ================= DATA ================= */
const HOUSES = ["Gryffindor", "Slytherin", "Ravenclaw", "Hufflepuff"];
const FALLBACK_IMAGE =
  "https://static1.srcdn.com/wordpress/wp-content/uploads/2025/07/harry-potter-daniel-radcliffe-looking-nervous-in-the-harry-potter-movies.jpg";

function normalizeHouse(house) {
  return house && house.trim()
    ? house
    : HOUSES[Math.floor(Math.random() * HOUSES.length)];
}

/* ================= FETCH LOGIC ================= */
async function summonChampion() {
  loading.classList.remove("hidden");

  const res = await fetch("https://api.potterdb.com/v1/characters");
  const json = await res.json();

  const valid = json.data.filter(c => c.attributes?.name);
  const chosen = valid[Math.floor(Math.random() * valid.length)];

  const name = chosen.attributes.name;
  const house = normalizeHouse(chosen.attributes.house);
  const image = chosen.attributes.image || FALLBACK_IMAGE;

  setTimeout(() => {
    hero.classList.remove("active");
    result.classList.add("active");

    card.innerHTML = `
      <h2>${name}</h2>
      <img src="${image}" onerror="this.src='${FALLBACK_IMAGE}'" />
      <p class="house ${house}">House: ${house}</p>
    `;

    loading.classList.add("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 1000);
}

/* ================= EVENTS ================= */
gobletBtn.addEventListener("click", summonChampion);

againBtn.addEventListener("click", () => {
  result.classList.remove("active");
  hero.classList.add("active");
});
