"use strict";

//? ============================================
//? RAWG.IO API CONFIGURATION
//? ============================================

// RAWG API: https://rawg.io/apidocs
// Will fetch ~20 games with their info
// const RAWG_API_KEY = 'YOUR_API_KEY_HERE';
// const RAWG_API_URL = 'https://api.rawg.io/api/games';

let allGames = [];

//? Mock game data - will be replaced with RAWG API calls later
//? Structure matches RAWG.io response format
const MOCK_GAMES = [
  {
    id: 1,
    name: "Neon Parkour",
    background_image: "https://via.placeholder.com/400x225/9333ea/ffffff?text=Neon+Parkour",
    description: "A fast-paced platformer with stunning visuals and tight controls that will test your reflexes",
    genres: [
      { id: 1, name: "Platformer" },
      { id: 2, name: "Action" },
      { id: 3, name: "Indie" }
    ]
  },
  {
    id: 2,
    name: "Quantum Realms",
    background_image: "https://via.placeholder.com/400x225/a855f7/ffffff?text=Quantum+Realms",
    description: "Strategic RPG with time manipulation mechanics and a deep storyline",
    genres: [
      { id: 4, name: "RPG" },
      { id: 5, name: "Strategy" }
    ]
  },
  {
    id: 3,
    name: "Synthwave Racer",
    background_image: "https://via.placeholder.com/400x225/ec4899/ffffff?text=Synthwave+Racer",
    description: "Arcade racing in a neon-drenched cyberpunk world with killer soundtrack",
    genres: [
      { id: 6, name: "Racing" },
      { id: 7, name: "Arcade" }
    ]
  },
  {
    id: 4,
    name: "Maple Valley Tales",
    background_image: "https://via.placeholder.com/400x225/10b981/ffffff?text=Maple+Valley",
    description: "Heartwarming adventure about finding home and building connections",
    genres: [
      { id: 8, name: "Adventure" },
      { id: 3, name: "Indie" }
    ]
  },
  {
    id: 5,
    name: "Puzzle Paradox",
    background_image: "https://via.placeholder.com/400x225/f59e0b/ffffff?text=Puzzle+Paradox",
    description: "Mind-bending puzzles across dimensions that challenge your perception",
    genres: [
      { id: 9, name: "Puzzle" },
      { id: 3, name: "Indie" }
    ]
  },
  {
    id: 6,
    name: "The Last Letter",
    background_image: "https://via.placeholder.com/400x225/6366f1/ffffff?text=The+Last+Letter",
    description: "Emotional narrative about connection and loss that will stay with you",
    genres: [
      { id: 8, name: "Adventure" },
      { id: 10, name: "Narrative" }
    ]
  },
  {
    id: 7,
    name: "Starbound Odyssey",
    background_image: "https://via.placeholder.com/400x225/8b5cf6/ffffff?text=Starbound",
    description: "Explore the cosmos in this space exploration game with endless possibilities",
    genres: [
      { id: 8, name: "Adventure" },
      { id: 11, name: "Simulation" }
    ]
  },
  {
    id: 8,
    name: "Shadow Protocol",
    background_image: "https://via.placeholder.com/400x225/ef4444/ffffff?text=Shadow+Protocol",
    description: "Tactical stealth game where every decision matters and danger lurks",
    genres: [
      { id: 2, name: "Action" },
      { id: 12, name: "Stealth" }
    ]
  },
  {
    id: 9,
    name: "Crystal Chronicles",
    background_image: "https://via.placeholder.com/400x225/06b6d4/ffffff?text=Crystal+Chronicles",
    description: "Classic JRPG with turn-based combat and an epic quest to save the world",
    genres: [
      { id: 4, name: "RPG" },
      { id: 13, name: "Turn-Based" }
    ]
  },
  {
    id: 10,
    name: "Pixel Dungeon Delve",
    background_image: "https://via.placeholder.com/400x225/84cc16/ffffff?text=Pixel+Dungeon",
    description: "Roguelike dungeon crawler with procedurally generated levels and permadeath",
    genres: [
      { id: 14, name: "Roguelike" },
      { id: 3, name: "Indie" }
    ]
  },
  {
    id: 11,
    name: "Neon City Nights",
    background_image: "https://via.placeholder.com/400x225/f43f5e/ffffff?text=Neon+City",
    description: "Detective noir adventure in a cyberpunk metropolis full of secrets",
    genres: [
      { id: 8, name: "Adventure" },
      { id: 15, name: "Detective" }
    ]
  },
  {
    id: 12,
    name: "Mech Warriors Arena",
    background_image: "https://via.placeholder.com/400x225/a3e635/ffffff?text=Mech+Warriors",
    description: "Pilot giant mechs in intense PvP battles with customizable loadouts",
    genres: [
      { id: 2, name: "Action" },
      { id: 16, name: "Multiplayer" }
    ]
  },
  {
    id: 13,
    name: "Woodland Spirits",
    background_image: "https://via.placeholder.com/400x225/22d3ee/ffffff?text=Woodland",
    description: "Peaceful farming sim meets magical creature collecting in an enchanted forest",
    genres: [
      { id: 11, name: "Simulation" },
      { id: 3, name: "Indie" }
    ]
  },
  {
    id: 14,
    name: "Time Loop Tactics",
    background_image: "https://via.placeholder.com/400x225/fb923c/ffffff?text=Time+Loop",
    description: "Strategic puzzle game where you must manipulate time to solve challenges",
    genres: [
      { id: 5, name: "Strategy" },
      { id: 9, name: "Puzzle" }
    ]
  },
  {
    id: 15,
    name: "Echoes of Eternity",
    background_image: "https://via.placeholder.com/400x225/c084fc/ffffff?text=Echoes",
    description: "Atmospheric horror adventure with psychological elements and branching paths",
    genres: [
      { id: 17, name: "Horror" },
      { id: 8, name: "Adventure" }
    ]
  },
  {
    id: 16,
    name: "Sky Pirates Legacy",
    background_image: "https://via.placeholder.com/400x225/14b8a6/ffffff?text=Sky+Pirates",
    description: "Airship combat and trading game set in a steampunk world above the clouds",
    genres: [
      { id: 2, name: "Action" },
      { id: 8, name: "Adventure" }
    ]
  },
  {
    id: 17,
    name: "Rhythm Revolution",
    background_image: "https://via.placeholder.com/400x225/f472b6/ffffff?text=Rhythm",
    description: "Music rhythm game with original soundtrack and competitive leaderboards",
    genres: [
      { id: 18, name: "Music" },
      { id: 7, name: "Arcade" }
    ]
  },
  {
    id: 18,
    name: "Demon Slayer Chronicles",
    background_image: "https://via.placeholder.com/400x225/dc2626/ffffff?text=Demon+Slayer",
    description: "Hack and slash action game with combo-based combat and boss battles",
    genres: [
      { id: 2, name: "Action" },
      { id: 4, name: "RPG" }
    ]
  },
  {
    id: 19,
    name: "Cosmic Garden",
    background_image: "https://via.placeholder.com/400x225/4ade80/ffffff?text=Cosmic+Garden",
    description: "Zen gardening simulator in space where you grow alien plants and ecosystems",
    genres: [
      { id: 11, name: "Simulation" },
      { id: 19, name: "Relaxing" }
    ]
  },
  {
    id: 20,
    name: "Vault Breaker",
    background_image: "https://via.placeholder.com/400x225/facc15/ffffff?text=Vault+Breaker",
    description: "Heist strategy game where you plan and execute elaborate robberies",
    genres: [
      { id: 5, name: "Strategy" },
      { id: 12, name: "Stealth" }
    ]
  }
];

allGames = [...MOCK_GAMES];

//? ============================================
//? GAME CARD CREATION
//? ============================================

function createGameCard(game) {
  // Extract genre names for display and search
  const genreNames = game.genres.map(g => g.name).join(", ");
  const genreList = game.genres.map(g => 
    `<span class="genre-tag">${g.name}</span>`
  ).join("");

  return $(`
    <div class="game-card" data-game-id="${game.id}">
      <div class="game-image-container">
        <img 
          class="game-image" 
          data-src="${game.background_image}" 
          alt="${game.name}"
        />
      </div>
      <div class="game-info">
        <h3 class="game-title">${game.name}</h3>
        <p class="game-description">${game.description}</p>
        <div class="game-genres">
          ${genreList}
        </div>
      </div>
    </div>
  `);
}

//? ============================================
//? DISPLAY GAMES
//? ============================================

function displayGames(games) {
  const container = $("#allGames");
  container.empty();

  if (games.length === 0) {
    container.html('<p class="no-results">No games found matching your search.</p>');
    return;
  }

  games.forEach((game) => {
    const card = createGameCard(game);
    container.append(card);
  });
}

//? ============================================
//? LAZY LOADING WITH INTERSECTION OBSERVER
//? ============================================

// Based on Test-2/05-lazy-loading pattern
const imageObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.3) {
        const img = $(entry.target);
        const src = img.data("src");

        if (src && !img.hasClass("loaded")) {
          img.attr("src", src);
          img.addClass("loaded");
          
          img.on("load", function () {
            $(this).addClass("visible");
          });

          imageObserver.unobserve(entry.target);
        }
      }
    });
  },
  {
    threshold: [0, 0.3, 1],
    rootMargin: "50px",
  }
);

function observeGameImages() {
  $(".game-image").each(function () {
    imageObserver.observe(this);
  });
}

//? ============================================
//? SEARCH FUNCTIONALITY
//? ============================================

function initSearch() {
  const searchInput = $("#searchInput");
  const searchButton = $("#searchButton");

  function performSearch() {
    const query = searchInput.val().toLowerCase().trim();

    if (!query) {
      // Reset to all games
      displayGames(allGames);
      setTimeout(observeGameImages, 100);
      return;
    }

    // Search in name, description, and genres
    const filtered = allGames.filter((game) => {
      const nameMatch = game.name.toLowerCase().includes(query);
      const descMatch = game.description.toLowerCase().includes(query);
      const genreMatch = game.genres.some((genre) =>
        genre.name.toLowerCase().includes(query)
      );

      return nameMatch || descMatch || genreMatch;
    });

    displayGames(filtered);
    setTimeout(observeGameImages, 100);
  }

  searchButton.on("click", performSearch);
  searchInput.on("keypress", function (e) {
    if (e.which === 13) {
      performSearch();
    }
  });
}

//? ============================================
//? API INTEGRATION (TO BE IMPLEMENTED)
//? ============================================

/*
async function fetchGamesFromRAWG() {
  try {
    const response = await fetch(
      `${RAWG_API_URL}?key=${RAWG_API_KEY}&page_size=20&ordering=-rating`
    );
    const data = await response.json();
    allGames = data.results;
    displayGames(allGames);
    setTimeout(observeGameImages, 100);
  } catch (error) {
    console.error('Error fetching games from RAWG:', error);
  }
}
*/

//? ============================================
//? INITIALIZATION
//? ============================================

$(document).ready(function () {
  console.log("🎮 Indie Game Hub Store Loaded");

  // Display all games
  displayGames(allGames);

  // Initialize lazy loading after cards are created
  setTimeout(() => {
    observeGameImages();
  }, 100);

  // Initialize search
  initSearch();

  console.log(`📦 Loaded ${allGames.length} games`);
});
