"use strict";

function getLibraryGames() {
  const storedLibrary = sessionStorage.getItem("gameLibrary");

  if (storedLibrary) {
    return JSON.parse(storedLibrary);
  }

  return [];
}

function getPlaytimeData() {
  const storedPlaytime = sessionStorage.getItem("gamePlaytime");

  if (storedPlaytime) {
    return JSON.parse(storedPlaytime);
  }

  return {};
}

function getGamePlaytime(gameId) {
  const playtimeData = getPlaytimeData();
  return playtimeData[gameId] || 0;
}

function addPlaytime(gameId) {
  const playtimeData = getPlaytimeData();
  playtimeData[gameId] = (playtimeData[gameId] || 0) + 1;
  sessionStorage.setItem("gamePlaytime", JSON.stringify(playtimeData));

  const lastPlayedData = getLastPlayedData();
  lastPlayedData[gameId] = Date.now();
  sessionStorage.setItem("gameLastPlayed", JSON.stringify(lastPlayedData));
}
}

/// Get last played timestamps
function getLastPlayedData() {
  const storedLastPlayed = sessionStorage.getItem("gameLastPlayed");
  return storedLastPlayed ? JSON.parse(storedLastPlayed) : {};
}

function createGameCard(game) {
  const genreList = game.genres && game.genres.length > 0
    ? game.genres.map((g) => g.name).join(", ")
    : "Indie";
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
        "background": `url(${user.profilePic}) center/cover`,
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
