"use strict";

/// Get games from localStorage
function getLibraryGames() {
  const storedLibrary = localStorage.getItem("gameLibrary");

  if (storedLibrary) {
    return JSON.parse(storedLibrary);
  }

  return [];
}

/// Get playtime data from localStorage
function getPlaytimeData() {
  const storedPlaytime = localStorage.getItem("gamePlaytime");

  if (storedPlaytime) {
    return JSON.parse(storedPlaytime);
  }

  return {};
}

/// Get playtime for a specific game (in hours)
function getGamePlaytime(gameId) {
  const playtimeData = getPlaytimeData();

  if (playtimeData[gameId]) {
    return playtimeData[gameId];
  }

  return 0;
}

/// Add playtime to a game
function addPlaytime(gameId) {
  const playtimeData = getPlaytimeData();

  if (playtimeData[gameId]) {
    playtimeData[gameId] = playtimeData[gameId] + 1;
  } else {
    playtimeData[gameId] = 1;
  }

  localStorage.setItem("gamePlaytime", JSON.stringify(playtimeData));

  // Update last played timestamp
  const lastPlayedData = getLastPlayedData();
  lastPlayedData[gameId] = Date.now();
  localStorage.setItem("gameLastPlayed", JSON.stringify(lastPlayedData));
}

/// Get last played timestamps
function getLastPlayedData() {
  const storedLastPlayed = localStorage.getItem("gameLastPlayed");

  if (storedLastPlayed) {
    return JSON.parse(storedLastPlayed);
  }

  return {};
}

/// Create a game card element
function createGameCard(game) {
  const genreList = game.genres.map((g) => g.name).join(", ");
  const playtime = getGamePlaytime(game.id);

  const card = $(`
    <div class="game-card">
      <img src="${game.background_image}" alt="${game.name}" class="game-image">
      <div class="game-info">
        <h3>${game.name}</h3>
        <p class="genres">${genreList}</p>
        <p class="description">${game.description}</p>
        <p class="playtime">Playtime: <span class="playtime-hours">${playtime}</span> hours</p>
        <button class="play-btn" data-game-id="${game.id}">Play Game</button>
      </div>
    </div>
  `);

  // Add click event for play button
  card.find(".play-btn").on("click", function () {
    addPlaytime(game.id);
    // Update playtime display
    card.find(".playtime-hours").text(getGamePlaytime(game.id));
    alert(`Playing ${game.name}! +1 hour added to playtime.`);
  });

  return card;
}

/// Display all games in the library
function displayLibraryGames() {
  const container = $("#gamesContainer");
  const games = getLibraryGames();

  // Clear container
  container.empty();

  if (games.length === 0) {
    container.html(
      '<p class="no-games">Your library is empty. Visit the Store to add games!</p>'
    );
    return;
  }

  // Create and append game cards
  games.forEach((game) => {
    const card = createGameCard(game);
    container.append(card);
  });
}

function loadUserProfile() {
  const userData = sessionStorage.getItem("userData");
  
  if (userData) {
    const user = JSON.parse(userData);
    const profileName = $(".profile-name");
    const profileAvatar = $(".profile-avatar");
    
    if (user.username) {
      profileName.text(user.username);
      profileAvatar.text(user.username.charAt(0).toUpperCase());
    }
    
    if (user.profilePic) {
      profileAvatar.css({
        "background-image": `url(${user.profilePic})`,
        "background-size": "cover",
        "background-position": "center"
      }).text("");
    }
  }
}

/// Initialize library
function init() {
  loadUserProfile();
  displayLibraryGames();
}

// Run when page loads
$(document).ready(init);
