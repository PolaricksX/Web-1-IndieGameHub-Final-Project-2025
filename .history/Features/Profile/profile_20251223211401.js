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

/// Get last played timestamp for each game
function getLastPlayedData() {
  const storedLastPlayed = localStorage.getItem("gameLastPlayed");

  if (storedLastPlayed) {
    return JSON.parse(storedLastPlayed);
  }

  return {};
}

/// Display recent activity (latest games played)
function displayRecentActivity() {
  const container = $("#activityContainer");
  const games = getLibraryGames();
  const playtimeData = getPlaytimeData();
  const lastPlayedData = getLastPlayedData();

  container.empty();

  if (games.length === 0) {
    container.html(
      '<p class="no-activity">No recent activity. Start playing games!</p>'
    );
    return;
  }

  // Filter games that have been played and sort by last played time
  const playedGames = [];

  for (let i = 0; i < games.length; i++) {
    const game = games[i];
    const playtime = playtimeData[game.id];
    const lastPlayed = lastPlayedData[game.id];

    if (playtime && playtime > 0) {
      playedGames.push({
        game: game,
        playtime: playtime,
        lastPlayed: lastPlayed,
      });
    }
  }

  // Sort by last played (most recent first)
  const sortByLastPlayed = (a, b) => {
    if (!a.lastPlayed) {
      return 1;
    }
    if (!b.lastPlayed) {
      return -1;
    }
    return b.lastPlayed - a.lastPlayed;
  };

  playedGames.sort(sortByLastPlayed);

  if (playedGames.length === 0) {
    container.html(
      '<p class="no-activity">No games played yet. Click "Play Game" in your library!</p>'
    );
    return;
  }

  // Display only the most recent 3 games
  const recentGames = playedGames.slice(0, 3);

  for (let i = 0; i < recentGames.length; i++) {
    const item = recentGames[i];
    let lastPlayedText = "Never";

    if (item.lastPlayed) {
      lastPlayedText = new Date(item.lastPlayed).toLocaleDateString();
    }

    const activityCard = $(`
      <div class="activity-card">
        <img src="${item.game.background_image}" alt="${item.game.name}" class="activity-image">
        <div class="activity-info">
          <h3 class="activity-title">${item.game.name}</h3>
          <p class="activity-playtime">${item.playtime} hours played</p>
          <p class="activity-date">Last played: ${lastPlayedText}</p>
        </div>
      </div>
    `);

    container.append(activityCard);
  }
}

/// Display all games with playtime
function displayGames() {
  const container = $("#gamesList");
  const games = getLibraryGames();
  const playtimeData = getPlaytimeData();

  container.empty();

  if (games.length === 0) {
    container.html(
      '<p class="no-games">No games in your library yet. Visit the Store!</p>'
    );
    return;
  }

  for (let i = 0; i < games.length; i++) {
    const game = games[i];
    const playtime = playtimeData[game.id];
    let hours = 0;

    if (playtime) {
      hours = playtime;
    }

    const gameCard = $(`
      <div class="game-card-profile">
        <img src="${game.background_image}" alt="${game.name}" class="game-image-profile">
        <div class="game-info-profile">
          <h3 class="game-title-profile">${game.name}</h3>
          <p class="game-playtime-profile">${hours} hours played</p>
        </div>
      </div>
    `);

    container.append(gameCard);
  }
}

/// Update games count in sidebar
function updateGamesCount() {
  const games = getLibraryGames();
  $("#gamesCount").text(games.length);
}

function loadUserProfile() {
  const userData = sessionStorage.getItem("userData");
  
  if (userData) {
    const user = JSON.parse(userData);
    const profileUsername = $("#profileUsername");
    const profilePic = $("#profilePic");
    
    if (user.username) {
      profileUsername.text(user.username);
    }
    
    if (user.profilePic) {
      profilePic.attr("src", user.profilePic);
    } else {
      profilePic.attr("src", "../../Public/Assets/default-avatar.png");
    }
  }
}

/// Initialize profile page
function init() {
  loadUserProfile();
  updateGamesCount();
  displayRecentActivity();
  displayGames();
}

// Run when page loads
$(document).ready(init);
