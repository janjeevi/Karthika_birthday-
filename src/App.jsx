
import { useState } from "react";
import "./App.css";
import MemorySection from "./components/MemorySection";
import Navigation from "./components/Navigation";
import Gallery from "./components/Gallery";
import Letter from "./components/Letter";
import Finale from "./components/Finale";
  
const confettiPieces = [
  "🌻", "🎀", "🍒", "✨", "🤎",
  "💛", "♡", "✦", "🌷", "🎉",
  "🐥", "💖", "✧", "🌼", "🎊",
];

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [surpriseOpened, setSurpriseOpened] = useState(false);

  const handleSurprise = () => {
    setSurpriseOpened((previous) => !previous);
  };

  return (
    <div className="birthday-page">

      <div className="magic-background">
        <span>✦</span>
        <span>♡</span>
        <span>✧</span>
        <span>🍒</span>
        <span>✨</span>
        <span>🌻</span>
        <span>♡</span>
        <span>✦</span>
      </div>

      {currentPage === "home" && (
        <div className="landing-content">
          <h1>A Universe Called Us ✨</h1>

          <p className="subtitle">
            A little world made with love, memories and magic.
          </p>

          <div className="birthday-card">

            {surpriseOpened && (
              <div className="confetti-burst">
                {confettiPieces.map((piece, index) => (
                  <span
                    key={index}
                    style={{
                      left: `${(index * 37) % 100}%`,
                      animationDelay: `${(index % 5) * 0.08}s`,
                      "--drift": `${
                        (index % 2 === 0 ? 1 : -1) *
                        (20 + (index % 4) * 15)
                      }px`,
                    }}
                  >
                    {piece}
                  </span>
                ))}
              </div>
            )}

            <span className="teddy">🧸</span>

            <h2>Happy Birthday, Karthika!</h2>

            <p>
              A special little universe created just for you.
            </p>

            <button onClick={handleSurprise}>
              {surpriseOpened
                ? "Close Your Surprise 💌"
                : "Open Your Surprise 🎀"}
            </button>

            {surpriseOpened && (
              <div className="surprise-note">
                <span>🌻</span>
                <h3>To my dearest Karthika!</h3>

                <p>
                  You are one of the sweetest chapters in my life.
                  May your day be filled with happiness, laughter
                  and beautiful memories.
                </p>

                <p className="love-note">
                  With lots of love, Zayra 🍒
                </p>
              </div>
            )}

          </div>

          <footer>Made with love by Zayra 🍒</footer>
        </div>
      )}

      {currentPage === "story" && (
        <MemorySection />
      )}

      {currentPage === "gallery" && (
        <Gallery />
      )}

      {currentPage === "letter" && (
        <Letter />
      )}
{currentPage === "finale" && (
  <Finale />
)}

      <Navigation
        currentPage={currentPage}
        onNavigate={setCurrentPage}
      />

    </div>
  );
}

export default App;
