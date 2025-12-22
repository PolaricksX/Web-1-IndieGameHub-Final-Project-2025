"use strict";

//? ============================================
//? RAWG API CONFIGURATION
//? ============================================

const RAWG_API_KEY = "YOUR_API_KEY_HERE"; // Get your free API key from https://rawg.io/apidocs
const RAWG_API_BASE = "https://api.rawg.io/api";
let allGames = [];

//? ============================================
//? FETCH GAMES FROM RAWG API
//? ============================================

async function fetchGamesFromRAWG() {
  try {
    const response = await fetch(
      `${RAWG_API_BASE}/games?key=${RAWG_API_KEY}&page_size=20&ordering=-rating`
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    // Transform RAWG data to our format
    allGames = data.results.map((game) => ({
      id: game.id,
      name: game.name,
      image: game.background_image || "https://via.placeholder.com/300x200/9333ea/ffffff?text=No+Image",
      description: game.description_raw || game.description || "No description available.",
      genres: game.genres ? game.genres.map(g => g.name) : [],
    }));

    console.log(`✅ Fetched ${allGames.length} games from RAWG`);
    return allGames;
  } catch (error) {
    console.error("❌ Error fetching games from RAWG:", error);
    return [];
  }
}

//? ============================================
//? GAME CARD CREATION
//? ============================================

function createGameCard(game) {
  // Truncate description to ~150 characters
  const shortDescription = game.description.length > 150 
    ? game.description.substring(0, 150) + "..." 
    : game.description;

  // Genres display
  const genresHTML = game.genres
    .slice(0, 3)
    .map((genre) => `<span class="game-genre">${genre}</span>`)
    .join("");

  return $(`
    <div class="game-card" data-game-id="${game.id}">
      <div class="game-image-container">
        <img 
          class="game-image" 
          data-src="${game.image}" 
          alt="${game.name}"
        />
      </div>
      <div class="game-info">
        <h3 class="game-title">${game.name}</h3>
        <p class="game-description">${shortDescription}</p>
        
        <div class="game-genres">
          ${genresHTML}
        </div>
        
        <button class="add-library-button" data-game-id="${game.id}">
          Add to Library
        </button>
      </div>
    </div>
  `);
}

//? ============================================
//? DISPLAY GAMES
//? ============================================

function displayAllGames(games) {
  const container = $("#allGames");
  container.empty();

  if (games.length === 0) {
    container.append('<p class="no-results">No games found.</p>');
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

const options = {
  threshold: [0, 0.3, 1], // Trigger at 0%, 30%, and 100% visibility
  rootMargin: "50px", // Start loading 50px before element comes into view
};

const observer = new IntersectionObserver((entries, observe) => {
  entries.forEach((entry) => {
    const card = $(entry.target);
    const image = card.find(".game-image");

    if (entry.intersectionRatio >= 0.3) {
      // Load the image when 30% visible
      const dataSrc = image.data("src");
      if (dataSrc && !image.hasClass("loaded")) {
        image.attr("src", dataSrc).addClass("loaded");
        card.addClass("visible");
      }
    }
  });
}, options);

function observeGameCards() {
  const cards = $(".game-card");
  cards.each(function () {
    observer.observe(this);
  });
}

//? ============================================
//? SEARCH
//? ============================================

function initSearch() {
  const searchInput = $("#searchInput");
  const searchButton = $("#searchButton");

  const performSearch = () => {
    const query = searchInput.val().toLowerCase().trim();

    if (!query) {
      // Reset to all games
      displayAllGames(allGames);
      setTimeout(observeGameCards, 100);
      return;
    }

    // Search in name, description, and genres
    const filtered = allGames.filter((game) => {
      const nameMatch = game.name.toLowerCase().includes(query);
      const descMatch = game.description.toLowerCase().includes(query);
      const genreMatch = game.genres.some((genre) =>
        genre.toLowerCase().includes(query)
      );

      return nameMatch || descMatch || genreMatch;
    });

    // Display filtered results
    displayAllGames(filtered);
    setTimeout(observeGameCards, 100);
  };

  searchButton.on("click", performSearch);
  searchInput.on("keypress", function (e) {
    if (e.which === 13) {
      performSearch();
    }
  });
}

//? ============================================
//? ADD TO LIBRARY BUTTON HANDLERS
//? ============================================

function initAddToLibraryButtons() {
  $(document).on("click", ".add-library-button", function () {
    const gameId = $(this).data("game-id");
    const game = allGames.find((g) => g.id === gameId);

    if (game) {
      console.log(`Adding game to library: ${game.name}`);
      
      // Visual feedback
      $(this).text("Added!").css("background-color", "#10b981");
      
      setTimeout(() => {
        $(this).text("Add to Library").css("background-color", "");
      }, 2000);
      
      // TODO: Implement actual library logic with your database API
      // - Save to user's library in database
      // - Update Library page
      // - Store in localStorage temporarily
    }
  });
}

//? ============================================
//? INITIALIZATION
//? ============================================

$(document).ready(async function () {
  console.log("🎮 Indie Game Hub Store Loading...");

  // Fetch games from RAWG API
  await fetchGamesFromRAWG();

  // Display all games
  displayAllGames(allGames);

  // Initialize observers after cards are created
  setTimeout(() => {
    observeGameCards();
  }, 100);

  // Initialize features
  initSearch();
  initAddToLibraryButtons();

  console.log(`📦 Loaded ${allGames.length} games from RAWG.io`);
});
