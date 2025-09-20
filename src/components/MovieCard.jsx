import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
  const handleImageError = (e) => {
    e.target.src =
      "https://via.placeholder.com/300x450/cccccc/666666?text=No+Image";
  };

  return (
    <Link
      to={`/movie/${movie.imdbID}`}
      className="group block bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
    >
      <div className="relative">
        <img
          src={
            movie.Poster !== "N/A"
              ? movie.Poster
              : "https://via.placeholder.com/300x450/cccccc/666666?text=No+Image"
          }
          alt={movie.Title}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
          onError={handleImageError}
        />
        <div className="absolute top-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs font-semibold">
          {movie.Type}
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-800 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {movie.Title}
        </h3>

        <div className="space-y-1 text-sm text-gray-600">
          <div className="flex items-center">
            <span className="font-medium">Year:</span>
            <span className="ml-2">{movie.Year}</span>
          </div>

          {movie.imdbID && (
            <div className="flex items-center">
              <span className="font-medium">IMDb ID:</span>
              <span className="ml-2 font-mono text-xs">{movie.imdbID}</span>
            </div>
          )}
        </div>

        <div className="mt-3 pt-3 border-t border-gray-100">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            View Details →
          </span>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
