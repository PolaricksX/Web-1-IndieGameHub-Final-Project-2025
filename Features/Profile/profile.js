"use strict";

function loadLibrary() {
  const saved = sessionStorage.getItem("gameLibrary");
  if (saved) {
    const data = JSON.parse(saved);
    return data;
  }
  return [];
}

function loadPlaytime() {
  const saved = sessionStorage.getItem("gamePlaytime");
  if (saved) {
    const data = JSON.parse(saved);
    return data;
  }
  return {};
}

function loadLastPlayed() {
  const saved = sessionStorage.getItem("gameLastPlayed");
  if (saved) {
    const data = JSON.parse(saved);
    return data;
  }
  return {};
}

function showActivity() {
  const container = $("#activityContainer");
  const games = loadLibrary();
  const hours = loadPlaytime();
  const lastPlayed = loadLastPlayed();

  container[0].innerHTML = "";

  if (games.length === 0) {
    container[0].innerHTML =
      '<p class="no-activity">No recent activity. Start playing games!</p>';
    return;
  }

  const playedGames = [];

  for (let i = 0; i < games.length; i++) {
    const game = games[i];
    const playtime = hours[game.id];
    const whenPlayed = lastPlayed[game.id];

    if (playtime && playtime > 0) {
      playedGames.push({
        game: game,
        playtime: playtime,
        lastPlayed: whenPlayed,
      });
    }
  }

  const sortByLastPlayed = (a, b) => {
    if (!a.lastPlayed) {
      return 1;
    }
    if (!b.lastPlayed) {
      return -1;
    }
    const diff = b.lastPlayed - a.lastPlayed;
    return diff;
  };

  playedGames.sort(sortByLastPlayed);

  if (playedGames.length === 0) {
    container[0].innerHTML =
      '<p class="no-activity">No games played yet. Click "Play Game" in your library!</p>';
    return;
  }

  const recentGames = playedGames.slice(0, 3);

  for (let i = 0; i < recentGames.length; i++) {
    const item = recentGames[i];
    let lastPlayedText = "Never";

    if (item.lastPlayed) {
      const date = new Date(item.lastPlayed);
      const formatted = date.toLocaleDateString();
      lastPlayedText = formatted;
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

function showGames() {
  const container = $("#gamesList");
  const games = loadLibrary();
  const hours = loadPlaytime();

  container[0].innerHTML = "";

  if (games.length === 0) {
    container[0].innerHTML =
      '<p class="no-games">No games in your library yet. Visit the Store!</p>';
    return;
  }

  for (let i = 0; i < games.length; i++) {
    const game = games[i];
    let playtime = 0;

    if (hours[game.id]) {
      playtime = hours[game.id];
    }

    const gameCard = $(`
      <div class="game-card-profile">
        <img src="${game.background_image}" alt="${game.name}" class="game-image-profile">
        <div class="game-info-profile">
          <h3 class="game-title-profile">${game.name}</h3>
          <p class="game-playtime-profile">${playtime} hours played</p>
        </div>
      </div>
    `);

    container.append(gameCard);
  }
}

function updateCount() {
  const games = loadLibrary();
  const count = games.length;
  const countElement = $("#gamesCount");
  countElement.text(count);
}

function loadProfile() {
  const userData = sessionStorage.getItem("userData");

  if (userData) {
    const parsed = JSON.parse(userData);
    const user = parsed;
    const profileUsername = $("#profileUsername");
    const profileAvatarLarge = $("#profileAvatarLarge");
    const tempAvatar = profileAvatarLarge.find(".temp-avatar");

    profileUsername.text(user.username);
    const firstChar = user.username.charAt(0);
    tempAvatar.text(firstChar);

    if (user.profilePic) {
      const picUrl = user.profilePic;
      profileAvatarLarge.css({
        background: `url(${picUrl}) center/cover`,
        "background-size": "cover",
        "background-position": "center",
      });
      tempAvatar[0].style.display = "none";
    }
  }
}

function start() {
  loadProfile();
  updateCount();
  showActivity();
  showGames();
}

start();
