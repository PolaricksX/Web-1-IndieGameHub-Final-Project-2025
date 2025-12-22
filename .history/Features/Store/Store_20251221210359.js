"use strict";

//? ============================================
//? STEAM API & DATA FETCHING
//? ============================================

// Steam API doesn't allow direct CORS requests, so we'll use a proxy or mock data
// For production, you'd need a backend proxy or use Steam's actual partner API
const STEAM_API_PROXY = "https://store.steampowered.com/api/featuredcategories/";
const GAMES_PER_PAGE = 20;
let currentPage = 1;
let allGames = [];
let isLoading = false;

//? Mock game data (since Steam API has CORS limitations)
//? In production, this would come from your backend API combining Steam + your database
const MOCK_GAMES = [
  {
    id: 1,
    title: "Neon Parkour",
    description: "A fast-paced platformer with stunning visuals and tight controls",
    price: 14.99,
    originalPrice: null,
    discount: 0,
    image: "https://via.placeholder.com/300x200/9333ea/ffffff?text=Neon+Parkour",
    studio: "Pixel Dreams Studio",
    genre: "Platformer",
    rating: 4.5,
    totalRatings: 3450,
    tags: ["Pixel Art", "Difficult", "Action"],
    platforms: ["Windows", "macOS", "Linux"],
    isFeatured: true,
    isNew: true,
  },
  {
    id: 2,
    title: "Quantum Realms",
    description: "Strategic RPG with time manipulation mechanics",
    price: 24.99,
    originalPrice: 29.99,
    discount: 20,
    image: "https://via.placeholder.com/300x200/a855f7/ffffff?text=Quantum+Realms",
    studio: "Quantum Games",
    genre: "RPG",
    rating: 4.8,
    totalRatings: 5670,
    tags: ["Story Rich", "Strategy", "Sci-Fi"],
    platforms: ["Windows", "PlayStation 5"],
    isFeatured: true,
    isNew: false,
  },
  {
    id: 3,
    title: "Synthwave Racer",
    description: "Arcade racing in a neon-drenched cyberpunk world",
    price: 19.99,
    originalPrice: null,
    discount: 0,
    image: "https://via.placeholder.com/300x200/ec4899/ffffff?text=Synthwave+Racer",
    studio: "RetroWave Interactive",
    genre: "Racing",
    rating: 4.3,
    totalRatings: 4120,
    tags: ["Cyberpunk", "Retro", "Fast-Paced"],
    platforms: ["Windows", "Nintendo Switch"],
    isFeatured: true,
    isNew: false,
  },
  {
    id: 4,
    title: "Maple Valley Tales",
    description: "Heartwarming adventure about finding home",
    price: 16.99,
    originalPrice: null,
    discount: 0,
    image: "https://via.placeholder.com/300x200/10b981/ffffff?text=Maple+Valley",
    studio: "Maple Leaf Studios",
    genre: "Adventure",
    rating: 4.7,
    totalRatings: 2890,
    tags: ["Story Rich", "Relaxing", "Indie"],
    platforms: ["Windows", "macOS"],
    isFeatured: false,
    isNew: true,
  },
  {
    id: 5,
    title: "Puzzle Paradox",
    description: "Mind-bending puzzles across dimensions",
    price: 9.99,
    originalPrice: 14.99,
    discount: 33,
    image: "https://via.placeholder.com/300x200/f59e0b/ffffff?text=Puzzle+Paradox",
    studio: "Bonjour Games",
    genre: "Puzzle",
    rating: 4.2,
    totalRatings: 1950,
    tags: ["Puzzle", "Minimalist", "Brain Training"],
    platforms: ["Windows", "Linux"],
    isFeatured: false,
    isNew: false,
  },
  {
    id: 6,
    title: "The Last Letter",
    description: "Emotional narrative about connection and loss",
    price: 12.99,
    originalPrice: null,
    discount: 0,
    image: "https://via.placeholder.com/300x200/6366f1/ffffff?text=The+Last+Letter",
    studio: "Thames Digital",
    genre: "Adventure",
    rating: 4.9,
    totalRatings: 4670,
    tags: ["Story Rich", "Emotional", "Narrative"],
    platforms: ["Windows", "macOS"],
    isFeatured: true,
    isNew: false,
  },
];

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
          <button class="buy-button" data-game-id="${game.id}">
            Buy Now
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

function loadMoreGames() {
  if (isLoading) return;

  isLoading = true;
  const start = (currentPage - 1) * GAMES_PER_PAGE;
  const end = start + GAMES_PER_PAGE;
  const gamesToLoad = allGames.slice(start, end);

  // Simulate API delay
  setTimeout(() => {
    displayAllGames(gamesToLoad);
    currentPage++;
    isLoading = false;
  }, 500);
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
        // Observe new cards after they're added
        setTimeout(observeGameCards, 100);
      }
    }
  });
}

//? ============================================
//? SEARCH & FILTER
//? ============================================

function initSearch() {
  const searchInput = $(".search-bar");
  const searchButton = $(".search-button");

  function performSearch() {
    const query = searchInput.val().toLowerCase().trim();

    if (!query) {
      // Reset to all games
      $("#allGames").empty();
      currentPage = 1;
      loadMoreGames();
      setTimeout(observeGameCards, 100);
      return;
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
    if (e.key === "Enter") {
      performSearch();
    }
  });
}

function initFilters() {
  $(".filter-select").on("change", function () {
    const filterType = $(this).find("option:first").text(); // "All Games" or "All Genres"
    const value = $(this).val();

    let filtered = [...allGames];

    if (filterType.includes("Games")) {
      // Filter by category
      if (value === "new") {
        filtered = filtered.filter((game) => game.isNew);
      } else if (value === "popular") {
        filtered = filtered.sort((a, b) => b.totalRatings - a.totalRatings);
      } else if (value === "sale") {
        filtered = filtered.filter((game) => game.discount > 0);
      }
    } else if (filterType.includes("Genres")) {
      // Filter by genre
      if (value !== "all") {
        filtered = filtered.filter(
          (game) => game.genre.toLowerCase() === value.toLowerCase()
        );
      }
    }

    // Display filtered results
    $("#allGames").empty();
    displayAllGames(filtered.slice(0, GAMES_PER_PAGE));
    setTimeout(observeGameCards, 100);
  });
}

//? ============================================
//? BUY BUTTON HANDLERS
//? ============================================

function initBuyButtons() {
  $(document).on("click", ".buy-button", function () {
    const gameId = $(this).data("game-id");
    const game = allGames.find((g) => g.id === gameId);

    if (game) {
      console.log(`Purchasing game: ${game.title}`);
      alert(`Added "${game.title}" to cart! Price: $${game.price.toFixed(2)}`);
      // TODO: Implement actual purchase logic with your database API
      // - Add to user's cart
      // - Process payment
      // - Add to user's library
    }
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
