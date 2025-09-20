// OMDB API service functions
const API_KEY = "1ade68a1"; // Replace with your actual OMDB API key
const BASE_URL = "https://www.omdbapi.com/";

/**
 * Search for movies by title
 * @param {string} query - Search query
 * @param {number} page - Page number for pagination
 * @param {string} type - Movie type filter (movie, series, episode)
 * @returns {Promise<Object>} Search results
 */
export const searchMovies = async (query, page = 1, type = "") => {
  try {
    const params = new URLSearchParams({
      apikey: API_KEY,
      s: query,
      page: page.toString(),
      ...(type && { type }),
    });

    const response = await fetch(`${BASE_URL}?${params}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    if (data.Response === "False") {
      throw new Error(data.Error || "No movies found");
    }

    return data;
  } catch (error) {
    console.error("Error searching movies:", error);
    throw error;
  }
};

/**
 * Get detailed information about a specific movie
 * @param {string} imdbID - IMDb ID of the movie
 * @returns {Promise<Object>} Movie details
 */
export const getMovieDetails = async (imdbID) => {
  try {
    const params = new URLSearchParams({
      apikey: API_KEY,
      i: imdbID,
      plot: "full",
    });

    const response = await fetch(`${BASE_URL}?${params}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    if (data.Response === "False") {
      throw new Error(data.Error || "Movie not found");
    }

    return data;
  } catch (error) {
    console.error("Error fetching movie details:", error);
    throw error;
  }
};

/**
 * Get movie by title (for detailed search)
 * @param {string} title - Movie title
 * @returns {Promise<Object>} Movie details
 */
export const getMovieByTitle = async (title) => {
  try {
    const params = new URLSearchParams({
      apikey: API_KEY,
      t: title,
      plot: "full",
    });

    const response = await fetch(`${BASE_URL}?${params}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    if (data.Response === "False") {
      throw new Error(data.Error || "Movie not found");
    }

    return data;
  } catch (error) {
    console.error("Error fetching movie by title:", error);
    throw error;
  }
};

/**
 * Get movies filtered by type
 * @param {string} type - Movie type (movie, series, episode)
 * @param {number} page - Page number
 * @returns {Promise<Object>} Filtered results
 */
export const getMoviesByType = async (type, page = 1) => {
  try {
    const params = new URLSearchParams({
      apikey: API_KEY,
      s: "movie", // Generic search term
      type: type,
      page: page.toString(),
    });

    const response = await fetch(`${BASE_URL}?${params}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    if (data.Response === "False") {
      throw new Error(data.Error || "No movies found");
    }

    return data;
  } catch (error) {
    console.error("Error fetching movies by type:", error);
    throw error;
  }
};
