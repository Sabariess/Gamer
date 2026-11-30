const games = [
  { name: "Bloxd.io", category: "Sandbox", rating: "4.9", url: "https://bloxd.io", image: "https://images.unsplash.com/photo-1607513746994-51f730a44832?auto=format&fit=crop&w=900&q=85" },
  { name: "Minefun.io", category: "Sandbox", rating: "4.8", url: "https://minefun.io", image: "https://images.unsplash.com/photo-1627856013091-fed6e4e30025?auto=format&fit=crop&w=900&q=85" },
  { name: "Vectaria.io", category: "Sandbox", rating: "4.7", url: "https://vectaria.io", image: "https://images.unsplash.com/photo-1603481546238-487240415921?auto=format&fit=crop&w=900&q=85" },
  { name: "WWE 2K14", category: "Sports", rating: "4.6", url: "https://wwe2k14.gamingretro.online/", image: "https://images.unsplash.com/photo-1544298621-35a989e4e1b5?auto=format&fit=crop&w=900&q=85" },
  { name: "GTA San Andreas", category: "Open World", rating: "4.8", url: "https://play.samp.directory/", image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=85" },
  { name: "GTA Vice City", category: "Open World", rating: "4.7", url: "https://online.playtab.space/vconline/", image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=85" },
  { name: "GTA IV", category: "Open World", rating: "4.6", url: "https://wix3.com/ps2/gtfor/", image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=85" },
  { name: "NFS Most Wanted", category: "Racing", rating: "4.8", url: "https://nfsmwonline.com/", image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=85" },
  { name: "NFS Carbon", category: "Racing", rating: "4.7", url: "https://nfscrb.xyz/", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85" },
  { name: "Krunker", category: "Shooter", rating: "4.9", url: "https://krunker.io", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=85" },
  { name: "Shell Shockers", category: "Shooter", rating: "4.8", url: "https://shellshock.io", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=85" },
  { name: "Venge.io", category: "Shooter", rating: "4.8", url: "https://venge.io", image: "https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=900&q=85" },
  { name: "1v1.LOL", category: "Action", rating: "4.7", url: "https://1v1.lol", image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=900&q=85" },
  { name: "SmashKarts", category: "Racing", rating: "4.8", url: "https://smashkarts.io", image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=85" },
  { name: "Drift Hunters", category: "Racing", rating: "4.7", url: "https://www.drifthunters.com/", image: "https://images.unsplash.com/photo-150373不?auto=format&fit=crop&w=900&q=85" },
  { name: "Slither.io", category: "Arcade", rating: "4.6", url: "https://slither.io", image: "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?auto=format&fit=crop&w=900&q=85" },
  { name: "Diep.io", category: "Shooter", rating: "4.5", url: "https://diep.io", image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=900&q=85" },
  { name: "Paper.io 2", category: "Strategy", rating: "4.7", url: "https://paper-io.com", image: "https://images.unsplash.com/photo-1556438064-2d7646166914?auto=format&fit=crop&w=900&q=85" },
  { name: "Hole.io", category: "Arcade", rating: "4.6", url: "https://hole-io.com", image: "https://images.unsplash.com/photo-1560419015-7c427e8ae5ba?auto=format&fit=crop&w=900&q=85" },
  { name: "Agar.io", category: "Arcade", rating: "4.5", url: "https://agar.io", image: "https://images.unsplash.com/photo-1580327344181-c1163234e5a0?auto=format&fit=crop&w=900&q=85" },
  { name: "Tetris", category: "Puzzle", rating: "4.9", url: "https://tetris.com/play-tetris", image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=900&q=85" },
  { name: "2048", category: "Puzzle", rating: "4.7", url: "https://play2048.co", image: "https://images.unsplash.com/photo-1614728263952-84ea256f9679?auto=format&fit=crop&w=900&q=85" },
  { name: "Chess.com", category: "Strategy", rating: "4.9", url: "https://www.chess.com/play", image: "https://images.unsplash.com/photo-1529693357019-7af3f7f1?auto=format&fit=crop&w=900&q=85" },
  { name: "Cookie Clicker", category: "Arcade", rating: "4.8", url: "https://orteil.dashnet.org/cookieclicker/", image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=85" },
  { name: "Little Alchemy 2", category: "Puzzle", rating: "4.7", url: "https://littlealchemy2.com/", image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=900&q=85" },
  { name: "Skribbl.io", category: "Party", rating: "4.6", url: "https://skribbl.io/", image: "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=900&q=85" },
  { name: "Gartic Phone", category: "Party", rating: "4.8", url: "https://garticphone.com/", image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=85" },
  { name: "Chess.org", category: "Strategy", rating: "4.5", url: "https://chess.org/", image: "https://images.unsplash.com/photo-1586165368502-1bad197a6461?auto=format&fit=crop&w=900&q=85" },
  { name: "GeoGuessr", category: "Puzzle", rating: "4.7", url: "https://www.geoguessr.com/", image: "https://images.unsplash.com/photo-1524666041070-9a876f8?auto=format&fit=crop&w=900&q=85" },
  { name: "Minecraft Classic", category: "Sandbox", rating: "4.6", url: "https://classic.minecraft.net/", image: "https://images.unsplash.com/photo-1607513746994-51f730a44832?auto=format&fit=crop&w=900&q=85" },
  { name: "Townscaper", category: "Sandbox", rating: "4.5", url: "https://townscaper.com/", image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=85" }
];

const categories = [
  ["▦", "Sandbox"], ["⌖", "Shooter"], ["◆", "Action"], ["◇", "Arcade"], ["▰", "Strategy"],
  ["◫", "Puzzle"], ["➤", "Racing"], ["◉", "Sports"], ["▧", "Open World"], ["✦", "Party"]
];

const grid = document.querySelector("#gameGrid");
const searchInput = document.querySelector("#searchInput");
const noResults = document.querySelector("#noResults");
let selectedCategory = null;
let expanded = false;

function renderGames(list) {
  grid.innerHTML = list.map(game => `
    <a class="game-card" href="${game.url}" target="_blank" rel="noopener noreferrer" aria-label="Open ${game.name} on an external website">
      <div class="game-cover">
        <img src="${game.image}" alt="${game.name} game artwork" loading="lazy" onerror="this.style.display='none'">
        <span class="cover-category">${game.category}</span>
        <span class="play-chip">▶</span>
      </div>
      <div class="game-info">
        <div><h3>${game.name}</h3><p>PLAY ON EXTERNAL SITE</p></div>
        <span class="game-rating">★ ${game.rating}</span>
      </div>
    </a>
  `).join("");
}

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  let list = games.filter(game => {
    const matchesQuery = !query || game.name.toLowerCase().includes(query) || game.category.toLowerCase().includes(query);
    return matchesQuery && (!selectedCategory || game.category === selectedCategory);
  });
  if (!expanded && !query && !selectedCategory) list = list.slice(0, 12);
  renderGames(list);
  noResults.hidden = list.length !== 0;
  document.querySelector("#viewAll").hidden = Boolean(query || selectedCategory);
  document.querySelector("#viewAll").innerHTML = expanded ? 'Show less <span>←</span>' : 'View all <span>→</span>';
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
document.querySelector("#clearSearch").addEventListener("click", () => {
  searchInput.value = "";
  selectedCategory = null;
  expanded = false;
  renderCategories();
  applyFilters();
});
document.querySelector("#viewAll").addEventListener("click", () => {
  expanded = !expanded;
  applyFilters();
});
document.querySelector("#themeButton").addEventListener("click", () => document.body.classList.toggle("light"));
document.addEventListener("keydown", event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

renderCategories();
applyFilters();
