import { MOCK_GAMES } from "../../Constants/games.js";

("use strict");

let allGames = [];


/// Create a game card element. 
function createGameCard(game) {
  const genreList = game.genres.map((g) => g.name).join(", "); // check this later.

  const card = $(`
    <div class="game-card">
      <img data-src="${game.background_image}" alt="${game.name}" class="game-image">
      <div class="game-info">
        <h3>${game.name}</h3>
        <p class="genres">${genreList}</p>
        <p class="description">${game.description}</p>
      </div>
    </div>
  `);

  return card;
}

/// Display Games/Creating Cards.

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

/// Lazy loading with Intersection Observer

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

// Search Functionality.

function initSearch() {
  const searchInput = $("#searchInput");
  const searchButton = $("#searchButton");

  const performSearch = () => {
    const query = searchInput.val().toLowerCase().trim();
    
    const filtered = query
      ? allGames.filter((game) =>
          game.name.toLowerCase().includes(query) ||
          game.description.toLowerCase().includes(query) ||
          game.genres.some((g) => g.name.toLowerCase().includes(query))
        )
      : allGames;

    displayGames(filtered);
    setTimeout(observeGameImages, 100);
  };

  searchButton.on("click", performSearch);
  searchInput.on("keypress", (e) => e.which === 13 && performSearch());
}
