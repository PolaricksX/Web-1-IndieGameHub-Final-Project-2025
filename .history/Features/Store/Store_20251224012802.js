"use strict";

import { getGames } from "../../Public/games.js";

let allGames = [];

function showNotification(message) {
  const notification = $("#notification");
  notification.text(message);
  notification.addClass("show");

  setTimeout(() => {
    notification.removeClass("show");
  }, 3000);
}

function makeCard(game) {
  let genreList = "Indie";

  if (game.genres && game.genres.length > 0) {
    genreList = "";
    for (let i = 0; i < game.genres.length; i++) {
      if (i > 0) {
        genreList = genreList + ", ";
      }
      genreList = genreList + game.genres[i].name;
    }
  }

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

  return card;
}

function saveGame(game) {
  const storedLibrary = sessionStorage.getItem("gameLibrary");
  let library = [];

  if (storedLibrary) {
    library = JSON.parse(storedLibrary);
  }

  let gameExists = false;
  for (let i = 0; i < library.length; i++) {
    if (library[i].id === game.id) {
      gameExists = true;
      break;
    }
  }

  if (!gameExists) {
    library.push(game);
    const libraryString = JSON.stringify(library);
    sessionStorage.setItem("gameLibrary", libraryString);
    showNotification(`${game.name} added to your library!`);
  } else {
    showNotification(`${game.name} is already in your library.`);
  }
}

function showGames(games) {
  const container = $("#allGames");
  container[0].innerHTML = "";

  if (games.length === 0) {
    container[0].innerHTML =
      '<p class="no-results">No games found matching your search.</p>';
    return;
  }

  for (let i = 0; i < games.length; i++) {
    const card = makeCard(games[i]);
    container.append(card);
  }
}

function setupAddButtons() {
  $("#allGames").on("click", ".add-to-library-btn", function () {
    const gameIdData = $(this).data("game-id");
    const gameId = gameIdData * 1;

    let game = null;
    for (let i = 0; i < allGames.length; i++) {
      if (allGames[i].id === gameId) {
        game = allGames[i];
        break;
      }
    }

    if (game) {
      saveGame(game);
    }
  });
}

function watchImages() {
  const images = $(".game-card");

  const options = {
    threshold: 0,
  };

  const observer = new IntersectionObserver((entries, observe) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const card = $(entry.target);
        const image = card.find(".game-image");
        const dataSrc = image.data("src");

        image.attr("src", dataSrc).addClass("loaded");
        card.addClass("visible");
        observe.unobserve(entry.target);
      }
    });
  }, options);

  images.each(function () {
    observer.observe(this);
  });
}

function setupSearch() {
  const searchInput = $("#searchInput");
  const searchButton = $("#searchButton");

  const performSearch = () => {
    const inputValue = searchInput[0].value;
    const lowercased = inputValue.toLowerCase();
    const query = lowercased.trim();

    if (!query) {
      showGames(allGames);
      watchImages();
      return;
    }

    const filtered = [];
    for (let i = 0; i < allGames.length; i++) {
      const game = allGames[i];
      const gameName = game.name.toLowerCase();
      const matches = gameName.includes(query);

      if (matches) {
        filtered.push(game);
      }
    }

    showGames(filtered);
    watchImages();
  };

  searchButton.on("click", performSearch);
  searchInput.on("keypress", (keypress) => {
    const key = keypress.key;
    if (key === "Enter") {
      performSearch();
    }
  });
}

function loadProfile() {
  const userData = sessionStorage.getItem("userData");

  if (userData) {
    const parsed = JSON.parse(userData);
    const user = parsed;
    const profileName = $("#profileName");
    const profileAvatar = $("#profileAvatar");

    profileName.text(user.username);
    const firstChar = user.username.charAt(0);
    profileAvatar.text(firstChar);

    if (user.profilePic) {
      const picUrl = user.profilePic;
      profileAvatar.css({
        background: `url(${picUrl}) center/cover`,
        "background-size": "cover",
        "background-position": "center",
      });
      profileAvatar.text("");
    }
  }
}

function start() {
  loadProfile();
  setupAddButtons();
  getGames()
    .then((data) => {
      const results = data.results;
      allGames = results;
      showGames(allGames);
      watchImages();
      setupSearch();
    })
    .catch((error) => {
      console.error("Failed to fetch games:", error);
      const container = $("#allGames");
      container[0].innerHTML =
        '<p class="no-results">Failed to load games. Please try again later.</p>';
    });
}

start();
