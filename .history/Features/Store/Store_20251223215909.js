"use strict";

import { fetchGames } from "../../Public/games.js";

let allGames = [];

/// Create a game card element.
function createGameCard(game) {
  const genreList =
    game.genres && game.genres.length > 0
      ? game.genres.map((g) => g.name).join(", ")
      : "Indie";

  const description =
    game.description_raw ||
    game.short_description ||
    "No description available.";

  const card = $(`
    <div class="game-card">
      <img data-src="${game.background_image}" alt="${game.name}" class="game-image">
      <div class="game-info">
        <h3>${game.name}</h3>
        <p class="genres">${genreList}</p>
        <button class="add-to-library-btn" data-game-id="${game.id}">Add to Library</button>
      </div>
    </div>
  `);

  card.find(".add-to-library-btn").on("click", function () {
    addGameToLibrary(game);
  });

  return card;
}

/// Add game to library (localStorage)
function addGameToLibrary(game) {
  let library = JSON.parse(sessionStorage.getItem("gameLibrary")) || [];

  const gameExists = library.some((g) => g.id === game.id);

  if (!gameExists) {
    library.push(game);
    sessionStorage.setItem("gameLibrary", JSON.stringify(library));
    alert(`${game.name} added to your library!`);
  } else {
    alert(`${game.name} is already in your library.`);
  }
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
  threshold: 0,
  rootMargin: "200px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const card = $(entry.target);
    const image = card.find(".game-image");

    if (entry.isIntersecting) {
      const dataSrc = image.data("src");
      if (dataSrc && !image.hasClass("loaded")) {
        image.attr("src", dataSrc).addClass("loaded");
        card.addClass("visible");
        observer.unobserve(entry.target);
      }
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
  const suggestionsContainer = $("#searchSuggestions");

  const performSearch = () => {
    const query = searchInput[0].value.toLowerCase().trim();
    suggestionsContainer.hide().empty();

    if (!query) {
      displayGames(allGames);
      observeGameImages();
      return;
    }

    const filtered = [];
    for (let i = 0; i < allGames.length; i++) {
      const gameName = allGames[i].name.toLowerCase();

      if (gameName.search(query) !== -1) {
        filtered.push(allGames[i]);
      }
    }

    displayGames(filtered);
    observeGameImages();
  };

  const showSuggestions = () => {
    const query = searchInput[0].value.toLowerCase().trim();

    if (!query) {
      suggestionsContainer.hide().empty();
      return;
    }

    const suggestions = [];
    for (let i = 0; i < allGames.length && suggestions.length < 5; i++) {
      const gameName = allGames[i].name.toLowerCase();
      if (gameName.includes(query)) {
        suggestions.push(allGames[i]);
      }
    }

    if (suggestions.length > 0) {
      suggestionsContainer.empty();
      suggestions.forEach((game) => {
        const suggestion = $(`
          <div class="suggestion-item">
            <img src="${game.background_image}" alt="${game.name}" class="suggestion-img">
            <span class="suggestion-text">${game.name}</span>
          </div>
        `);
        
        suggestion.on("click", function() {
          searchInput[0].value = game.name;
          performSearch();
        });
        
        suggestionsContainer.append(suggestion);
      });
      suggestionsContainer.show();
    } else {
      suggestionsContainer.hide().empty();
    }
  };

  searchInput[0].addEventListener("input", showSuggestions);
  
  searchInput[0].addEventListener("focus", () => {
    if (searchInput[0].value.trim()) {
      showSuggestions();
    }
  });

  $(document).on("click", function(e) {
    if (!$(e.target).closest(".search-container").length) {
      suggestionsContainer.hide();
    }
  });

  searchButton[0].addEventListener("click", performSearch);
  searchInput[0].addEventListener("keypress", (keypress) => {
    if (keypress.key === "Enter") {
      performSearch();
    }
  });
}

function loadUserProfile() {
  const userData = sessionStorage.getItem("userData");

  if (userData) {
    const user = JSON.parse(userData);
    const profileName = $("#profileName");
    const profileAvatar = $("#profileAvatar");

    if (user.username) {
      profileName.text(user.username);
      profileAvatar.text(user.username.charAt(0).toUpperCase());
    }

    if (user.profilePic) {
      profileAvatar
        .css({
          background: `url(${user.profilePic}) center/cover`,
          "background-size": "cover",
          "background-position": "center",
        })
        .text("");
    }
  }
}

/// Initialize the store
function init() {
  loadUserProfile();
  fetchGames()
    .then((data) => {
      allGames = data.results;
      displayGames(allGames);
      observeGameImages();
      initSearch();
    })
    .catch((error) => {
      console.error("Failed to fetch games:", error);
      $("#allGames").html(
        '<p class="no-results">Failed to load games. Please try again later.</p>'
      );
    });
}

// Run when page loads
$(document).ready(init);
