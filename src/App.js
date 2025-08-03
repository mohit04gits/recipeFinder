import React, { useState, useCallback } from "react";
import SearchBar from "./components/SearchBar";
import RecipeCard from "./components/RecipeCard";
import ErrorDisplay from "./components/ErrorDisplay";
import InitialStateDisplay from "./components/InitialStateDisplay";
import LoadingSpinner from "./components/LoadingSpinner";

import {
  generateApiResponse,
  fetchUnsplashImage,
} from "./utils/apiUtils";

const App = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [recipeData, setRecipeData] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = useCallback(async (query) => {
    setIsLoading(true);
    setError(null);
    setRecipeData(null);
    setImageUrl("");
    setSearchQuery(query);

    const textPrompt = `Provide a recipe for ${query}. Respond with a JSON object containing two keys: "ingredients" (an array of strings) and "instructions" (an array of strings).`;

    const textPayload = {
      contents: [{ parts: [{ text: textPrompt }] }],
      generationConfig: { responseMimeType: "application/json" },
    };

    try {
      // Get recipe text from Gemini
      const textResponse = await generateApiResponse(
        "gemini-2.5-flash-preview-05-20",
        textPayload
      );

      const recipeJsonText =
        textResponse?.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!recipeJsonText) {
        throw new Error("Could not generate recipe text.");
      }

      console.log("Raw response from Gemini:", recipeJsonText); // Optional debug

      // Fix common formatting issues before parsing
      const cleanedJson = recipeJsonText
        .replace(/,\s*}/g, "}")
        .replace(/,\s*]/g, "]");

      let parsedRecipe;
      try {
        parsedRecipe = JSON.parse(cleanedJson);
      } catch (parseErr) {
        throw new Error("Gemini returned an invalid JSON. Try a different query.");
      }

      setRecipeData(parsedRecipe);

      // Fetch image from Unsplash
      const fallbackImage = await fetchUnsplashImage(query);
      setImageUrl(fallbackImage);
    } catch (err) {
      console.error("Error:", err);
      setError(
        `Failed to fetch the recipe for "${query}". Please try again later.`
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  const renderContent = () => {
    if (isLoading) return <LoadingSpinner />;
    if (error) return <ErrorDisplay message={error} />;
    if (recipeData) {
      return (
        <RecipeCard
          recipeData={recipeData}
          imageUrl={imageUrl}
          query={searchQuery}
        />
      );
    }
    return <InitialStateDisplay />;
  };

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto">
        <header className="text-center my-8 md:my-12">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-800 mb-2 bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-red-500">
            AI Recipe Finder
          </h1>
          <p className="text-lg text-gray-500">
            Your personal AI chef, powered by Gemini.
          </p>
        </header>
        <main>
          <SearchBar onSearch={handleSearch} isLoading={isLoading} />
          <div className="mt-4">{renderContent()}</div>
        </main>
      </div>
    </div>
  );
};

export default App;
