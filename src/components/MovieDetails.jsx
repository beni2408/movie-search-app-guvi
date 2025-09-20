import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getMovieDetails } from "../services/api";
import LoadingSpinner from "./LoadingSpinner";
import ErrorMessage from "./ErrorMessage";

const MovieDetails = () => {
  const { imdbID } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getMovieDetails(imdbID);
        setMovie(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (imdbID) {
      fetchMovieDetails();
    }
  }, [imdbID]);

  const handleImageError = (e) => {
    e.target.src =
      "https://via.placeholder.com/400x600/cccccc/666666?text=No+Image";
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  if (!movie) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-6xl mb-4">🎬</div>
        <h3 className="text-xl font-semibold text-gray-600 mb-2">
          Movie not found
        </h3>
        <Link to="/" className="text-blue-600 hover:text-blue-800 font-medium">
          ← Back to Search
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Back Button */}
      <div className="mb-6">
        <Link
          to="/"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
        >
          ← Back to Search
        </Link>
      </div>

      {/* Movie Details */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="md:flex">
          {/* Movie Poster */}
          <div className="md:w-1/3">
            <img
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://via.placeholder.com/400x600/cccccc/666666?text=No+Image"
              }
              alt={movie.Title}
              className="w-full h-auto md:h-full object-cover"
              onError={handleImageError}
            />
          </div>

          {/* Movie Information */}
          <div className="md:w-2/3 p-8">
            <div className="mb-6">
              <h1 className="text-4xl font-bold text-gray-800 mb-2">
                {movie.Title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-gray-600">
                <span className="text-lg">{movie.Year}</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                  {movie.Type}
                </span>
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                  {movie.Rated}
                </span>
                <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
                  {movie.Runtime}
                </span>
              </div>
            </div>

            {/* Plot */}
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Plot</h2>
              <p className="text-gray-600 leading-relaxed">{movie.Plot}</p>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Director</h3>
                <p className="text-gray-600">{movie.Director}</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Writer</h3>
                <p className="text-gray-600">{movie.Writer}</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Actors</h3>
                <p className="text-gray-600">{movie.Actors}</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Genre</h3>
                <p className="text-gray-600">{movie.Genre}</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Language</h3>
                <p className="text-gray-600">{movie.Language}</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Country</h3>
                <p className="text-gray-600">{movie.Country}</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Released</h3>
                <p className="text-gray-600">{movie.Released}</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-800 mb-2">DVD</h3>
                <p className="text-gray-600">{movie.DVD}</p>
              </div>
            </div>

            {/* Ratings */}
            {movie.Ratings && movie.Ratings.length > 0 && (
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  Ratings
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {movie.Ratings.map((rating, index) => (
                    <div key={index} className="bg-gray-50 p-4 rounded-lg">
                      <div className="font-semibold text-gray-800">
                        {rating.Source}
                      </div>
                      <div className="text-2xl font-bold text-blue-600">
                        {rating.Value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Additional Info */}
            <div className="border-t pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Awards</h3>
                  <p className="text-gray-600">{movie.Awards}</p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">
                    Box Office
                  </h3>
                  <p className="text-gray-600">{movie.BoxOffice}</p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">
                    Production
                  </h3>
                  <p className="text-gray-600">{movie.Production}</p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Website</h3>
                  {movie.Website !== "N/A" ? (
                    <a
                      href={movie.Website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 underline"
                    >
                      Visit Website
                    </a>
                  ) : (
                    <p className="text-gray-500">Not available</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
