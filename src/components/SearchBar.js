import React, { useState } from "react";

// A simple SVG icon for the search button.
const SearchIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

// The search bar component.
const SearchBar = ({ onSearch, isLoading }) => {
  const [query, setQuery] = useState("");

  const handleSearchClick = () => {
    if (query.trim() && !isLoading) {
      onSearch(query);
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      handleSearchClick();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex shadow-lg rounded-full overflow-hidden border-2 border-transparent focus-within:border-orange-500 transition-all duration-300">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="e.g., 'Spicy Thai Green Curry'"
        className="flex-grow p-4 pl-6 text-lg text-gray-700 bg-white focus:outline-none"
        disabled={isLoading}
      />
      <button
        onClick={handleSearchClick}
        className="bg-orange-500 text-white p-4 hover:bg-orange-600 disabled:bg-orange-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
        disabled={isLoading}
      >
        <SearchIcon />
      </button>
    </div>
  );
};

export default SearchBar;
