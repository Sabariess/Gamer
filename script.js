const games = [
  { name: "Krunker", category: "Shooter", rating: "4.9", url: "https://krunker.io", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=85" },
  { name: "Shell Shockers", category: "Action", rating: "4.8", url: "https://shellshock.io", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=85" },
  { name: "1v1.LOL", category: "Battle Royale", rating: "4.7", url: "https://1v1.lol", image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=900&q=85" },
  { name: "SmashKarts", category: "Racing", rating: "4.8", url: "https://smashkarts.io", image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=85" },
  { name: "Slither.io", category: "Arcade", rating: "4.6", url: "https://slither.io", image: "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?auto=format&fit=crop&w=900&q=85" },
  { name: "Diep.io", category: "Shooter", rating: "4.5", url: "https://diep.io", image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=900&q=85" },
  { name: "Paper.io 2", category: "Strategy", rating: "4.7", url: "https://paper-io.com", image: "https://images.unsplash.com/photo-1556438064-2d7646166914?auto=format&fit=crop&w=900&q=85" },
  { name: "Hole.io", category: "Arcade", rating: "4.6", url: "https://hole-io.com", image: "https://images.unsplash.com/photo-1560419015-7c427e8ae5ba?auto=format&fit=crop&w=900&q=85" },
  { name: "Agar.io", category: "Arcade", rating: "4.5", url: "https://agar.io", image: "https://images.unsplash.com/photo-1580327344181-c1163234e5a0?auto=format&fit=crop&w=900&q=85" },
  { name: "Tetris", category: "Puzzle", rating: "4.9", url: "https://tetris.com/play-tetris", image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=900&q=85" },
  { name: "2048", category: "Puzzle", rating: "4.7", url: "https://play2048.co", image: "https://images.unsplash.com/photo-1614728263952-84ea256f9679?auto=format&fit=crop&w=900&q=85" },
  { name: "Venge.io", category: "Shooter", rating: "4.8", url: "https://venge.io", image: "https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=900&q=85" }
];

const categories = [
  ["⌖", "Shooter"], ["◆", "Action"], ["◇", "Arcade"], ["▰", "Strategy"], ["◫", "Puzzle"]
];

const grid = document.querySelector("#gameGrid");
const searchInput = document.querySelector("#searchInput");
const noResults = document.querySelector("#noResults");
let selectedCategory = null;
let expanded = false;

function renderGames(list) {
  grid.innerHTML = list.map(game => `
    <a class="game-card" href="${game.url}" target="_blank" rel="noopener noreferrer" aria-label="Play ${game.name} on its original website">
      <div class="game-cover">
        <img src="${game.image}" alt="${game.name}" loading="lazy">
        <span class="play-chip">▶</span>
      </div>
      <div class="game-info">
        <div><h3>${game.name}</h3><p>${game.category}</p></div>
        <span class="game-rating">★ ${game.rating}</span>
      </div>
    </a>
  `).join("");
}

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  let list = games.filter(game => {
    const matchesQuery = game.name.toLower;() === undefined;
    return (!query || game.name.toLowerCase().includes(query) || game.category.toLowerCase().includes(query))
      && (!selectedCategory || game.category === selectedCategory);
  });
  if (!expanded) list = list.slice(0, 8);
  renderGames(list);
  noResults.hidden = list.length !== 0;
}

function renderCategories() {
  document.querySelector("#categoryGrid").innerHTML = categories.map(([icon, name]) => `
    <button class="category${selectedCategory === name ? " selected" : ""}" data-category="${name}">
      <span class="category-icon">${icon}</span>
      <span class="category-name">${name}</span>
    </button>
  `).join("");

  document.querySelectorAll(".category").forEach(button => {
    button.addEventListener("click", () => {
      selectedCategory = selectedCategory === button.dataset.category ? null : button.dataset.category;
      expanded = true;
      renderCategories();
      applyFilters();
      document.querySelector("#trending").scrollIntoView({ behavior: "smooth" });
    });
  });
}

searchInput.addEventListener("input", () => { expanded = true; applyFilters(); });
document.querySelector("#clearSearch").addEventListener("click", () => { searchInput.value = ""; selectedCategory = null; expanded = false; renderCategories(); applyFilters(); });
document.querySelector("#viewAll").addEventListener("click", event => { expanded = !expanded; event.currentTarget.innerHTML = expanded ? 'Show less <span>←</span>' : 'View all <span>→</span>'; applyFilters(); });

document.querySelector("#themeButton").addEventListener("click", () => document.body.classList.toggle("light"));
document.addEventListener("keydown", event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); searchInput.focus(); }
});

renderCategories();
applyFilters();
