export function getGames() {
  const url = `https://api.rawg.io/api/games?key=9b0da5637b35478c8961f01fb40d1aea&page_size=20&page=1`;

  return fetch(url).then((response) => {
    if (!response.ok) {
      const status = response.status;
      const statusText = response.statusText;
      throw new Error(`Failed to fetch games: ${status} ${statusText}`);
    }
    const json = response.json();
    return json;
  });
}

export function getDetails() {
  const url = `https://api.rawg.io/api/games/3498?key=9b0da5637b35478c8961f01fb40d1aea`;

  return fetch(url).then((response) => {
    if (!response.ok) {
      const status = response.status;
      const statusText = response.statusText;
      throw new Error(`Failed to fetch game details: ${status} ${statusText}`);
    }
    const json = response.json();
    return json;
  });
}

export function getByGenre() {
  const url = `https://api.rawg.io/api/games?key=9b0da5637b35478c8961f01fb40d1aea&genres=4&page_size=20`;

  return fetch(url).then((response) => {
    if (!response.ok) {
      const status = response.status;
      const statusText = response.statusText;
      throw new Error(
        `Failed to fetch games by genre: ${status} ${statusText}`
      );
    }
    const json = response.json();
    return json;
  });
}
