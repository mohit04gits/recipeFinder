import React from 'react';

// A component to display when the app first loads, before any search.
const InitialStateDisplay = () => (
    <div className="text-center p-8 bg-white/60 rounded-2xl shadow-sm max-w-2xl mx-auto mt-10 animate-fade-in">
        <h2 className="text-2xl font-bold text-gray-700">What are you craving today?</h2>
        <p className="mt-2 text-gray-500">
            Enter a dish name above, and our AI chef will whip up a recipe for you!
        </p>
    </div>
);

export default InitialStateDisplay;
