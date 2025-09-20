import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { searchMovies, getMoviesByType } from "../services/api";
import MovieCard from "./MovieCard";
import Pagination from "./Pagination";
import LoadingSpinner from "./LoadingSpinner";
import ErrorMessage from "./ErrorMessage";

const SearchPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalResults, setTotalResults] = useState(0);
  const [selectedType, setSelectedType] = useState("");
  const [searchPerformed, setSearchPerformed] = useState(false);

  const movieTypes = [
    { value: "", label: "All Types" },
    { value: "movie", label: "Movies" },
    { value: "series", label: "TV Series" },
    { value: "episode", label: "Episodes" },
  ];

  const handleSearch = async (page = 1) => {
    if (!searchQuery.trim()) {
      setError("Please enter a search term");
      return;
    }

    setLoading(true);
    setError("");
    setSearchPerformed(true);

    try {
      const data = await searchMovies(searchQuery, page, selectedType);
      setMovies(data.Search || []);
      setTotalPages(Math.ceil(data.totalResults / 10));
      setTotalResults(data.totalResults);
      setCurrentPage(page);
    } catch (err) {
      setError(err.message);
      setMovies([]);
      setTotalPages(0);
      setTotalResults(0);
    } finally {
      setLoading(false);
    }
  };

  const handleTypeFilter = async (type) => {
    setSelectedType(type);
    setCurrentPage(1);

    if (searchQuery.trim()) {
      await handleSearch(1);
    } else {
      // If no search query, show movies of selected type
      setLoading(true);
      setError("");
      setSearchPerformed(true);

      try {
        const data = await getMoviesByType(type, 1);
        setMovies(data.Search || []);
        setTotalPages(Math.ceil(data.totalResults / 10));
        setTotalResults(data.totalResults);
        setCurrentPage(1);
      } catch (err) {
        setError(err.message);
        setMovies([]);
        setTotalPages(0);
        setTotalResults(0);
      } finally {
        setLoading(false);
      }
    }
  };

  const handlePageChange = (page) => {
    handleSearch(page);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch(1);
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Search Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Search for movies, TV series, episodes..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
            />
          </div>
          <button
            onClick={() => handleSearch(1)}
            disabled={loading}
            className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </div>

        {/* Filter Dropdown */}
        <div className="mt-4">
          <label
            htmlFor="type-filter"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Filter by Type:
          </label>
          <select
            id="type-filter"
            value={selectedType}
            onChange={(e) => handleTypeFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {movieTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Section */}
      {searchPerformed && (
        <div className="bg-white rounded-lg shadow-md p-6">
          {loading ? (
            <LoadingSpinner />
          ) : error ? (
            <ErrorMessage message={error} />
          ) : (
            <>
              {totalResults > 0 && (
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">
                    Search Results
                  </h2>
                  <p className="text-gray-600">
                    Found {totalResults} result{totalResults !== 1 ? "s" : ""}
                    {selectedType &&
                      ` for ${
                        movieTypes.find((t) => t.value === selectedType)?.label
                      }`}
                  </p>
                </div>
              )}

              {movies.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {movies.map((movie) => (
                      <MovieCard key={movie.imdbID} movie={movie} />
                    ))}
                  </div>

                  {totalPages > 1 && (
                    <Pagination
                      currentPage={currentPage}
                      totalPages={totalPages}
                      onPageChange={handlePageChange}
                    />
                  )}
                </>
              ) : (
                <div className="text-center py-12">
                  <div className="text-gray-400 text-6xl mb-4">🎬</div>
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">
                    No movies found
                  </h3>
                  <p className="text-gray-500">
                    Try adjusting your search terms or filters
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* Welcome Message */}
      {!searchPerformed && (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <div className="text-gray-400 text-8xl mb-6">🎬</div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Welcome to Movie Search
          </h2>
          <p className="text-gray-600 text-lg mb-6">
            Search for your favorite movies, TV series, and episodes using the
            OMDB API
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
            <span className="bg-gray-100 px-3 py-1 rounded-full">Movies</span>
            <span className="bg-gray-100 px-3 py-1 rounded-full">
              TV Series
            </span>
            <span className="bg-gray-100 px-3 py-1 rounded-full">Episodes</span>
            <span className="bg-gray-100 px-3 py-1 rounded-full">
              Detailed Info
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchPage;
