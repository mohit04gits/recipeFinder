import React from "react";

// A component to show a user-friendly error message.
const ErrorDisplay = ({ message }) => (
  <div className="mt-8 text-center text-red-700 bg-red-100 p-4 rounded-lg max-w-2xl mx-auto border border-red-200 animate-fade-in">
    <p className="font-bold">Oops! Something went wrong.</p>
    <p>{message}</p>
  </div>
);

export default ErrorDisplay;
