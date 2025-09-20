const ErrorMessage = ({ message }) => {
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
      <div className="text-red-400 text-6xl mb-4">⚠️</div>
      <h3 className="text-lg font-semibold text-red-800 mb-2">
        Something went wrong
      </h3>
      <p className="text-red-600 mb-4">
        {message || "An unexpected error occurred. Please try again."}
      </p>
      <div className="text-sm text-red-500">
        <p>Possible solutions:</p>
        <ul className="mt-2 space-y-1">
          <li>• Check your internet connection</li>
          <li>• Try refreshing the page</li>
          <li>• Verify your search terms</li>
          <li>• Check if the OMDB API is accessible</li>
        </ul>
      </div>
    </div>
  );
};

export default ErrorMessage;
