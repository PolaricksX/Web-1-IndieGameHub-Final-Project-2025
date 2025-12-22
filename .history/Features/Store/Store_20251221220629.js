"use strict";

//? ============================================
//? GAME DATA
//? ============================================

const GAMES_PER_PAGE = 20;
let allGames = [];



// Duplicate mock games to have more content for lazy loading demo
for (let i = 0; i < 10; i++) {
  MOCK_GAMES.forEach((game) => {
    allGames.push({
      ...game,
      id: allGames.length + 1,
      title: `${game.title} ${i > 0 ? i + 1 : ""}`,
    });
  });
}

//? ============================================
//? GAME CARD CREATION
//? ============================================

function createGameCard(game) {
  const discountBadge =
    game.discount > 0
      ? `<span class="discount-badge">-${game.discount}%</span>`
      : "";

  const originalPriceHTML = game.originalPrice
    ? `<span class="original-price">$${game.originalPrice.toFixed(2)}</span>`
    : "";

  const featuredBadge = game.isFeatured
    ? `<span class="badge featured-badge">Featured</span>`
    : "";
  const newBadge = game.isNew
    ? `<span class="badge new-badge">New</span>`
    : "";

  const platformIcons = game.platforms
    .slice(0, 3)
    .map(
      (platform) =>
        `<span class="platform-icon" title="${platform}">${getPlatformIcon(
          platform
        )}</span>`
    )
    .join("");

  const card = $(`
    <div class="game-card" data-game-id="${game.id}">
      <div class="game-image-container">
        <img data-src="${game.image}" alt="${game.title}" class="game-image">
        <div class="game-overlay">
          ${featuredBadge}
          ${newBadge}
          ${discountBadge}
        </div>
      </div>
      <div class="game-info">
        <h3 class="game-title">${game.title}</h3>
        <p class="game-studio">${game.studio}</p>
        <div class="game-meta">
          <span class="game-genre">${game.genre}</span>
          <div class="game-rating">
            <span class="rating-stars">★</span>
            <span class="rating-value">${game.rating}</span>
            <span class="rating-count">(${game.totalRatings})</span>
          </div>
        </div>
        <div class="game-tags">
          ${game.tags
            .slice(0, 3)
            .map((tag) => `<span class="tag">${tag}</span>`)
            .join("")}
        </div>
        <div class="game-platforms">
          ${platformIcons}
        </div>
        <div class="game-footer">
          <div class="game-price">
            ${originalPriceHTML}
            <span class="current-price">$${game.price.toFixed(2)}</span>
          </div>
          <button class="add-library-button" data-game-id="${game.id}">
            Add to Library
          </button>
        </div>
      </div>
    </div>
  `);

  return card;
}

function getPlatformIcon(platform) {
  const icons = {
    Windows: "🪟",
    macOS: "🍎",
    Linux: "🐧",
    "PlayStation 5": "🎮",
    "PlayStation 4": "🎮",
    "Xbox Series X/S": "🎮",
    "Xbox One": "🎮",
    "Nintendo Switch": "🎮",
  };
  return icons[platform] || "💻";
}

//? ============================================
//? DISPLAY FUNCTIONS
//? ============================================

function displayFeaturedGames() {
  const featuredGames = allGames.filter((game) => game.isFeatured).slice(0, 6);
  const container = $("#featuredGames");

  featuredGames.forEach((game) => {
    const card = createGameCard(game);
    container.append(card);
  });
}

function displayAllGames(games) {
  const container = $("#allGames");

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

    if (entry.intersectionRatio < 0.3) {
      // Optional: remove loaded class if scrolled away
      // card.removeClass("visible");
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
//? INFINITE SCROLL
//? ============================================

function initInfiniteScroll() {
  $(window).on("scroll", function () {
    const scrollTop = $(window).scrollTop();
    const windowHeight = $(window).height();
    const documentHeight = $(document).height();

    // Load more when user is 200px from bottom
    if (scrollTop + windowHeight >= documentHeight - 200) {
      const totalGames = allGames.length;
      const loadedGames = (currentPage - 1) * GAMES_PER_PAGE;

      if (loadedGames < totalGames && !isLoading) {
        loadMoreGames();
    SEARCH
    }

    // Filter games
    const filtered = allGames.filter(
      (game) =>
        game.title.toLowerCase().includes(query) ||
        game.description.toLowerCase().includes(query) ||
        game.studio.toLowerCase().includes(query) ||
        game.genre.toLowerCase().includes(query) ||
        game.tags.some((tag) => tag.toLowerCase().includes(query))
    );

    // Display filtered results
    $("#allGames").empty();
    displayAllGames(filtered);
    setTimeout(observeGameCards, 100);
  }

  searchButton.on("click", performSearch);
  searchInput.on("keypress", function (e) {
    ifdisplayAllGames(allGames);
    }
  });
}

function initFilters() {
//? ============================================
//? ADD TO LIBRARY BUTTON HANDLERS
//? ============================================

function initAddToLibraryButtons() {
  $(document).on("click", ".add-library-button", function () {
    const gameId = $(this).data("game-id");
    const game = allGames.find((g) => g.id === gameId);

    if (game) {
      console.log(`Adding game to library: ${game.title}`);
      
      // Visual feedback
      $(this).text("Added!").css("background-color", "#10b981");
      
      setTimeout(() => {
        $(this).text("Add to Library").css("background-color", "");
      }, 2000);
      
      // TODO: Implement actual library logic with your database API
      // - Save to user's library in database
      // - Update Library page
      // - Store in localStorage temporaril
  });
}

//? ============================================
//? INITIALIZATION
//? ============================================

$(document).ready(function () {
  console.log("🎮 Indie Game Hub Store Loaded");

  // Load initial games
  displayFeaturedGames();
  loadMoreGames();

  // Initialize observers after cards are created
  setTimeout(() => {
    observeGameCards();
  }, 100);

  // Initialize features
  initInfiniteScroll();
  initSearch();
  initFilters();
  initBuyButtons();

  console.log(`📦 Loaded ${allGames.length} games`);
});
displayAllGames(allGames);

  // Initialize observers after cards are created
  setTimeout(() => {
    observeGameCards();
  }, 100);

  // Initialize features
  initSearch();
  initAddToLibrar