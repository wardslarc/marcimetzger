import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const video = document.createElement("video");
    video.src = "/freevideo.mp4";
    video.preload = "auto";

    video.oncanplaythrough = () => {
      // Trigger fade-out animation
      setFadeOut(true);
      // Remove loader after animation finishes
      setTimeout(() => setIsLoading(false), 500); // match CSS transition
    };
  }, []);

  return (
    <>
      {isLoading && (
        <div
          className={`fixed inset-0 flex flex-col items-center justify-center bg-white z-50 transition-opacity duration-500 ${
            fadeOut ? "opacity-0" : "opacity-100"
          }`}
        >
          <img
            src="https://img1.wsimg.com/isteam/ip/067a4d42-19e8-46d9-9bed-578bf62dd44e/blob-6c0c2e0.png/:/rs=w:1071,h:334,cg=true,m/cr=w:1071,h:334/qt=q:95"
            alt="Logo"
            className="w-40 mb-6"
          />
          <div className="w-12 h-12 border-4 border-gray-300 border-t-cyan-500 rounded-full animate-spin"></div>
        </div>
      )}

      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </>
  );
}

export default App;
