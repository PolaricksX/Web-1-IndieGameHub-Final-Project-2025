"use strict";

function showNotification(message) {
  const notification = $("#notification");
  notification.text(message);
  notification.addClass("show");

  setTimeout(() => {
    notification.removeClass("show");
  }, 3000);
}

function loadLibrary() {
  const storedLibrary = sessionStorage.getItem("gameLibrary");

  if (storedLibrary) {
    const parsed = JSON.parse(storedLibrary);
    return parsed;
  }

  return [];
}

function loadPlaytime() {
  const storedPlaytime = sessionStorage.getItem("gamePlaytime");

  if (storedPlaytime) {
    const parsed = JSON.parse(storedPlaytime);
    return parsed;
  }

  return {};
}

function loadLastPlayed() {
  const storedLastPlayed = sessionStorage.getItem("gameLastPlayed");

  if (storedLastPlayed) {
    const parsed = JSON.parse(storedLastPlayed);
    return parsed;
  }

  return {};
}

function addPlaytime(gameId) {
  const playtimeData = loadPlaytime();

  if (playtimeData[gameId]) {
    playtimeData[gameId] = playtimeData[gameId] + 1;
  } else {
    playtimeData[gameId] = 1;
  }

  const playtimeString = JSON.stringify(playtimeData);
  sessionStorage.setItem("gamePlaytime", playtimeString);

  const lastPlayedData = loadLastPlayed();
  lastPlayedData[gameId] = Date.now();
  const lastPlayedString = JSON.stringify(lastPlayedData);
  sessionStorage.setItem("gameLastPlayed", lastPlayedString);

  return playtimeData[gameId];
}

function makeCard(game, playtimeData) {
  let playtime = 0;
  if (playtimeData[game.id]) {
    playtime = playtimeData[game.id];
  }

  const card = $(`
    <div class="game-card">
      <img src="${game.background_image}" alt="${game.name}" class="game-image">
      <div class="game-info">
        <h3>${game.name}</h3>
        <p class="playtime">Playtime: <span class="playtime-hours">${playtime}</span> hours</p>
        <button class="play-btn" data-game-id="${game.id}">Play Game</button>
      </div>
    </div>
  `);

  return card;
}

function showLibrary(gamesToDisplay) {
  const container = $("#gamesContainer");
  let games = loadLibrary();

  if (gamesToDisplay) {
    games = gamesToDisplay;
  }

  container[0].innerHTML = "";

  if (games.length === 0) {
    container[0].innerHTML =
      '<p class="no-games">Your library is empty. Visit the Store to add games!</p>';
    return;
  }

  const playtimeData = loadPlaytime();

  for (let i = 0; i < games.length; i++) {
    const card = makeCard(games[i], playtimeData);
    container.append(card);
  }
}

function setupPlayButtons() {
  $("#gamesContainer").on("click", ".play-btn", function () {
    const gameIdData = $(this).data("game-id");
    const gameId = gameIdData * 1;
    const games = loadLibrary();

    let game = null;
    for (let i = 0; i < games.length; i++) {
      if (games[i].id === gameId) {
        game = games[i];
        break;
      }
    }

    if (game) {
      const updatedPlaytime = addPlaytime(gameId);
      const button = $(this);
      const playtimeContainer = button.siblings(".playtime");
      const playtimeHours = playtimeContainer.find(".playtime-hours");
      playtimeHours.text(updatedPlaytime);
      showNotification(`Playing ${game.name}! +1 hour added to playtime.`);
    }
  });
}

function setupSearch() {
  $(".search-bar").on("input", function () {
    const searchValue = $(this)[0].value;
    const searchTerm = searchValue.toLowerCase();
    const allGames = loadLibrary();

    if (searchTerm === "") {
      showLibrary();
      return;
    }

    const filteredGames = [];
    for (let i = 0; i < allGames.length; i++) {
      const game = allGames[i];
      const gameName = game.name.toLowerCase();
      const matches = gameName.includes(searchTerm);
      if (matches) {
        filteredGames.push(game);
      }
    }

    showLibrary(filteredGames);
  });
}

function loadProfile() {
  const userData = sessionStorage.getItem("userData");

  if (userData) {
    const parsed = JSON.parse(userData);
    const user = parsed;
    const profileName = $(".profile-name");
    const profileAvatar = $(".profile-avatar");

    profileName.text(user.username);

    if (user.profilePic) {
      profileAvatar.css({
        background: `url(${user.profilePic}) center/cover`,
        "background-size": "cover",
        "background-position": "center",
      });
    }
  }
}

$(function () {
  loadProfile();
  showLibrary();
  setupPlayButtons();
  setupSearch();
});
