("use strict");

// Get games from localStorage
function getLibraryGames() {
  const library = localStorage.getItem('gameLibrary');
  return library ? JSON.parse(library) : [];
}

// Create a game card element
function createGameCard(game) {
  const genreList = game.genres.map((g) => g.name).join(", ");

  const card = document.createElement('div');
  card.className = 'game-card';
  
  card.innerHTML = `
    <img src="${game.background_image}" alt="${game.name}" class="game-image">
    <div class="game-info">
      <h3>${game.name}</h3>
      <p class="genres">${genreList}</p>
      <p class="description">${game.description}</p>
    </div>
  `;

  return card;
}

// Display all games in the library
function displayLibraryGames() {
  const container = document.getElementById('gamesContainer');
  const games = getLibraryGames();

  // Clear container
  container.innerHTML = '';

  if (games.length === 0) {
    container.innerHTML = '<p class="no-games">Your library is empty. Visit the Store to add games!</p>';
    return;
  }

  // Create and append game cards
  games.forEach((game) => {
    const card = createGameCard(game);
    container.appendChild(card);
  });
}

// Initialize library when page loads
document.addEventListener('DOMContentLoaded', () => {
  displayLibraryGames();
});
