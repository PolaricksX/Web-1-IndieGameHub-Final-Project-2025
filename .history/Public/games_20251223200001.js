const API_KEY = "9b0da5637b35478c8961f01fb40d1aea";

const BASE_URL = "https://api.rawg.io/api";

/**
 * Fetches a list of games from the RAWG.IO API
 *
 * @returns {Promise<Object>} A promise that resolves to the API response containing games data
 * @throws {Error} If the fetch request fails
 *
 * @example
 * fetchGames()
 *   .then(data => console.log(data.results))
 *   .catch(error => console.error('Failed to fetch games:', error));
 */
export function fetchGames() {
  const url = `${BASE_URL}/games?key=${API_KEY}&page_size=20&page=1`;

  return fetch(url).then((response) => {
    if (!response.ok) {
      throw new Error(
        `Failed to fetch games: ${response.status} ${response.statusText}`
      );
    }
    return response.json();
  });
}

/**
 * Fetches detailed information for a specific game by its ID
 *
 * @returns {Promise<Object>} A promise that resolves to the game details
 * @throws {Error} If the fetch request fails
 *
 * @example
 * fetchGameDetails()
 *   .then(game => console.log(game.name, game.rating))
 *   .catch(error => console.error('Failed to fetch game details:', error));
 */
export function fetchGameDetails() {
  const url = `${BASE_URL}/games/3498?key=${API_KEY}`;

  return fetch(url).then((response) => {
    if (!response.ok) {
      throw new Error(
        `Failed to fetch game details: ${response.status} ${response.statusText}`
      );
    }
    return response.json();
  });
}

/**
 * Fetches games by a specific genre
 *
 * @returns {Promise<Object>} A promise that resolves to the API response containing filtered games
 * @throws {Error} If the fetch request fails
 *
 * @example
 * fetchGamesByGenre()
 *   .then(data => console.log(data.results))
 *   .catch(error => console.error('Failed to fetch games by genre:', error));
 */
export function fetchGamesByGenre() {
  const url = `${BASE_URL}/games?key=${API_KEY}&genres=4&page_size=20`;

  return fetch(url).then((response) => {
    if (!response.ok) {
      throw new Error(
        `Failed to fetch games by genre: ${response.status} ${response.statusText}`
      );
    }
    return response.json();
  });
}
