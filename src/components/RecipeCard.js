import React from "react";

const IngredientsIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-6 w-6 mr-2 inline-block text-orange-500"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
    />
  </svg>
);

const InstructionsIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-6 w-6 mr-2 inline-block text-orange-500"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
    />
  </svg>
);

const RecipeCard = ({ recipeData, imageUrl, query }) => {
  if (!recipeData) return null;

  const { ingredients, instructions } = recipeData;

  return (
    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden my-12 max-w-4xl w-full mx-auto animate-fade-in">
      {/* Image on Top */}
      <div className="relative w-full bg-gray-100">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={`A delicious looking ${query}`}
            className="w-full max-h-[500px] object-cover object-center rounded-t-2xl"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src =
                "https://placehold.co/800x800/f7fafc/4a5568?text=Image+Not+Found";
            }}
          />
        ) : (
          <div className="h-64 w-full flex items-center justify-center bg-gray-200">
            <div className="animate-pulse text-gray-500">Generating Image...</div>
          </div>
        )}
      </div>

      {/* Recipe Details */}
      <div className="p-6 sm:p-10">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 capitalize mb-2">
          {query}
        </h2>
        <p className="text-gray-500 mb-8">
          A delicious recipe generated just for you by our AI chef.
        </p>

        <div className="space-y-8">
          {/* Ingredients */}
          <div>
            <h3 className="text-2xl font-bold text-gray-700 mb-4 flex items-center">
              <IngredientsIcon /> Ingredients
            </h3>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              {ingredients.map((item, index) => (
                <li
                  key={index}
                  className="hover:text-orange-600 transition duration-200"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Instructions */}
          <div>
            <h3 className="text-2xl font-bold text-gray-700 mb-4 flex items-center">
              <InstructionsIcon /> Instructions
            </h3>
            <ol className="list-decimal pl-5 space-y-4 text-gray-700">
              {instructions.map((step, index) => (
                <li
                  key={index}
                  className="hover:text-orange-600 transition duration-200"
                >
                  {/* 🛠 Strip manual numbers like "1.", "2." from API */}
                  {step.replace(/^\d+\.?\s*/, "")}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
