import React from "react";

// A loading spinner to show while fetching data.
const LoadingSpinner = () => (
  <div className="flex flex-col justify-center items-center p-10 text-center animate-fade-in">
    <div className="animate-spin rounded-full h-20 w-20 border-t-4 border-b-4 border-orange-500 mb-4"></div>
    <p className="text-lg text-gray-600 font-medium">
      Finding delicious recipes...
    </p>
    <p className="text-sm text-gray-500">This might take a moment.</p>
  </div>
);

export default LoadingSpinner;
