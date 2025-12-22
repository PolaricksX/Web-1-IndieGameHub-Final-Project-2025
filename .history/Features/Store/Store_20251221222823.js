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

const options = {
  threshold: [0, 0.3, 1],
  rootMargin: "50px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const card = $(entry.target);
    const image = card.find(".game-image");
    
    if (entry.intersectionRatio >= 0.3) {
      const dataSrc = image.data("src");
      if (dataSrc && !image.hasClass("loaded")) {
        image.attr("src", dataSrc).addClass("loaded");
        card.addClass("visible");
      }
    }
    
    if (entry.intersectionRatio < 0.3) {
      card.removeClass("visible");
      image.removeClass("loaded");
    }
  });
}, options);

function observeGameImages() {
  const cards = $(".game-card");
  cards.each(function () {
    observer.observe(this);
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
