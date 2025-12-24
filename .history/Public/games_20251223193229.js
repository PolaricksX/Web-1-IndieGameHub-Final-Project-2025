/**
 * API key for RAWG.IO API
 * Replace 'YOUR_API_KEY_HERE' with your actual API key from rawg.io
 */
const API_KEY = 'YOUR_API_KEY_HERE';

/**
 * Base URL for the RAWG.IO API
 */
const BASE_URL = 'https://api.rawg.io/api';

/**
 * Fetches a list of games from the RAWG.IO API
 * 
 * @param {number} limit - The number of games to fetch (default: 20)
 * @param {number} page - The page number for pagination (default: 1)
 * @returns {Promise<Object>} A promise that resolves to the API response containing games data
 * @throws {Error} If the fetch request fails
 * 
 * @example
 * fetchGames(20, 1)
 *   .then(data => console.log(data.results))
 *   .catch(error => console.error('Failed to fetch games:', error));
 */
export function fetchGames(limit = 20, page = 1) {
  const url = `${BASE_URL}/games?key=${API_KEY}&page_size=${limit}&page=${page}`;
  
  return fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Failed to fetch games: ${response.status} ${response.statusText}`);
      }
      return response.json();
    });
}

/**
 * Fetches detailed information for a specific game by its ID
 * 
 * @param {number} gameId - The ID of the game to fetch details for
 * @returns {Promise<Object>} A promise that resolves to the game details
 * @throws {Error} If the fetch request fails
 * 
 * @example
 * fetchGameDetails(3498)
 *   .then(game => console.log(game.name, game.rating))
 *   .catch(error => console.error('Failed to fetch game details:', error));
 */
export function fetchGameDetails(gameId) {
  const url = `${BASE_URL}/games/${gameId}?key=${API_KEY}`;
  
  return fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Failed to fetch game details: ${response.status} ${response.statusText}`);
      }
      return response.json();
    });
}

/**
 * Fetches games by a specific genre
 * 
 * @param {number} genreId - The ID of the genre to filter by
 * @param {number} limit - The number of games to fetch (default: 20)
 * @returns {Promise<Object>} A promise that resolves to the API response containing filtered games
 * @throws {Error} If the fetch request fails
 * 
 * @example
 * fetchGamesByGenre(4, 10) // Action games
 *   .then(data => console.log(data.results))
 *   .catch(error => console.error('Failed to fetch games by genre:', error));
 */
export function fetchGamesByGenre(genreId, limit = 20) {
  const url = `${BASE_URL}/games?key=${API_KEY}&genres=${genreId}&page_size=${limit}`;
  
  return fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Failed to fetch games by genre: ${response.status} ${response.statusText}`);
      }
      return response.json();
    });
}
