"use strict";

/// Get games from localStorage
function getLibraryGames() {
  const storedLibrary = localStorage.getItem('gameLibrary');
  return storedLibrary ? JSON.parse(storedLibrary) : [];
}

/// Create a game card element
function createGameCard(game) {
  const genreList = game.genres.map((g) => g.name).join(", ");

  const card = $(`
    <div class="game-card">
      <img src="${game.background_image}" alt="${game.name}" class="game-image">
      <div class="game-info">
        <h3>${game.name}</h3>
        <p class="genres">${genreList}</p>
        <p class="description">${game.description}</p>
      </div>
    </div>
  `);

  return card;
}

/// Display all games in the library
function displayLibraryGames() {
  const container = $("#gamesContainer");
  const games = getLibraryGames();

  // Clear container
  container.empty();

  if (games.length === 0) {
    container.html('<p class="no-games">Your library is empty. Visit the Store to add games!</p>');
    return;
  }

  // Create and append game cards
  games.forEach((game) => {
    const card = createGameCard(game);
    container.append(card);
  });
}

/// Initialize library
function init() {
  displayLibraryGames();
}

// Run when page loads
$(document).ready(init);
