export const base64ToImageUrl = (base64String) => `data:image/png;base64,${base64String}`;

// Access env variables
const GEMINI_API_KEY = process.env.REACT_APP_GEMINI_API_KEY;
const UNSPLASH_API_KEY = process.env.REACT_APP_UNSPLASH_API_KEY;

/**
 * Google Generative AI API call with retry mechanism.
 */
export const generateApiResponse = async (model, payload, endpoint = 'generateContent') => {
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:${endpoint}?key=${GEMINI_API_KEY}`;

  let retries = 3;
  let delay = 1000;

  while (retries > 0) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorBody = await response.text();
        throw new Error(`API request failed: ${response.status} ${errorBody}`);
      }

      return await response.json();
    } catch (err) {
      retries--;
      if (retries === 0) throw err;
      await new Promise(res => setTimeout(res, delay));
      delay *= 2;
    }
  }
};

/**
 * Unsplash image fetch fallback.
 */
export const fetchUnsplashImage = async (query) => {
  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&client_id=${UNSPLASH_API_KEY}&per_page=1`;

  const res = await fetch(url);
  const data = await res.json();

  if (data.results?.length > 0) {
    return data.results[0].urls.regular;
  }

  throw new Error("No Unsplash image found.");
};
