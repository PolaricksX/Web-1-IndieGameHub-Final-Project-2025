import { MOCK_GAMES } from "../../Constants/games.js";

("use strict");

let allGames = [];

//? Card Creation

function createGameCard(game) {
  // Extract genre names for display and search
  const genreNames = game.genres.map((g) => g.name).join(", ");
  const genreList = game.genres
    .map((g) => `<span class="genre-tag">${g.name}</span>`)
    .join("");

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
    container.html(
      '<p class="no-results">No games found matching your search.</p>'
    );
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
