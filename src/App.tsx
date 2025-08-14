import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const video = document.createElement("video");
    video.src = "/freevideo.mp4";
    video.preload = "auto";
    
    video.onloadedmetadata = () => {
      setFadeOut(true);
      setTimeout(() => setIsLoading(false), 500);
    };

    video.onerror = () => {
      setError("Video failed to load. Showing content anyway.");
      setFadeOut(true);
      setTimeout(() => setIsLoading(false), 500);
    };

    const fallbackTimeout = setTimeout(() => {
      if (isLoading) {
        setError("Loading taking longer than expected. Showing content.");
        setFadeOut(true);
        setTimeout(() => setIsLoading(false), 500);
      }
    }, 5000);

    return () => {
      clearTimeout(fallbackTimeout);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {isLoading && (
        <div
          className={`fixed inset-0 flex flex-col items-center justify-center bg-white z-50 transition-opacity duration-500 ${
            fadeOut ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="relative">
            <div className="absolute -inset-4 bg-cyan-400 rounded-full blur-md opacity-20 animate-pulse"></div>
            <div className="relative bg-white rounded-full p-4 shadow-lg">
              <svg
                className="w-16 h-16 text-cyan-500 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Loading Your Experience</h2>
            <p className="text-gray-600 max-w-md">
              We're preparing everything for you. This should only take a moment...
            </p>
          </div>
        </div>
      )}
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </div>
  );
}

export default App;
