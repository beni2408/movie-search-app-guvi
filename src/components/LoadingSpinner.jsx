const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center py-12">
      <div className="relative">
        <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-blue-200 border-t-blue-400 rounded-full animate-spin"></div>
        </div>
      </div>
      <span className="ml-4 text-lg text-gray-600">Loading...</span>
    </div>
  );
};

export default LoadingSpinner;
