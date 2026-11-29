
import React, { useEffect, useRef, useState } from "react";
import "./IntroPage2.css";

const credits = [
  {
    id: 1,
    text: "Some people are born to be special...",
    type: "emotional",
  },
  {
    id: 2,
    text: "A little drama, a little attitude...",
    type: "funny",
  },
  {
    id: 3,
    text: "Sometimes cute, sometimes dangerous... Especially when angry! 😂",
    type: "funny",
  },
  {
    id: 4,
    text: "A heart that cares more than it shows...",
    type: "emotional",
  },
  {
    id: 5,
    text: "Someone who makes even simple moments beautiful.",
    type: "special",
  },
  {
    id: 6,
    text: "Maybe you don't see it, but you are stronger than you think.",
    type: "motivation",
  },
  {
    id: 7,
    text: "You've faced things silently and still found a reason to smile.",
    type: "emotional",
  },
  {
    id: 8,
    text: "Never underestimate the magic you carry within you.",
    type: "motivation",
  },
  {
    id: 9,
    text: "Keep believing in yourself. Your best chapters are still waiting.",
    type: "motivation",
  },
  {
    id: 10,
    text: "The world is waiting to see the beautiful things you'll become.",
    type: "final-credit",
  },
];

function IntroPage2({ onNext, onContinue }) {
  const [currentCredit, setCurrentCredit] = useState(0);
  const [finished, setFinished] = useState(false);
  const audioRef = useRef(null);

  const nextPage = onNext || onContinue;

  // Background music
  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.volume = 0.65;
    audio.loop = true;

    const startMusic = () => {
      audio.play().catch(() => {
        // Browser autoplay restrictions may require user interaction.
      });
    };

    startMusic();

    // Retry when the user first interacts with the page.
    const retryMusic = () => {
      if (audio.paused) {
        audio.play().catch(() => {});
      }
    };

    window.addEventListener("pointerdown", retryMusic);
    window.addEventListener("keydown", retryMusic);

    return () => {
      window.removeEventListener("pointerdown", retryMusic);
      window.removeEventListener("keydown", retryMusic);
      audio.pause();
    };
  }, []);

  // Every credit stays on screen for exactly 3 seconds.
  useEffect(() => {
    if (finished) return;

    const timer = setInterval(() => {
      setCurrentCredit((previous) => {
        if (previous >= credits.length - 1) {
          clearInterval(timer);
          setFinished(true);
          return previous;
        }

        return previous + 1;
      });
    }, 3000);

    return () => clearInterval(timer);
  }, [finished]);

  const handleLetsGo = () => {
    const audio = audioRef.current;

    if (audio && audio.paused) {
      audio.play().catch(() => {});
    }

    if (nextPage) {
      nextPage();
    }
  };

  return (
    <main className="intro2-page">
      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}music/background-music12.mp3`}
        autoPlay
        loop
        preload="auto"
      />

      {/* Cinematic background */}
      <div className="intro2-background">
        <div className="intro2-grain" />

        <div className="intro2-glow intro2-glow-one" />
        <div className="intro2-glow intro2-glow-two" />

        {Array.from({ length: 35 }).map((_, index) => (
          <span
            className="intro2-particle"
            key={index}
            style={{
              left: `${(index * 37 + 11) % 100}%`,
              top: `${(index * 53 + 7) % 100}%`,
              animationDelay: `${(index % 8) * 0.7}s`,
              animationDuration: `${5 + (index % 5)}s`,
            }}
          />
        ))}
      </div>

      {/* Credit sequence */}
      <section className="intro2-content">
        {!finished ? (
          <div
            className={`intro2-credit intro2-${credits[currentCredit].type}`}
            key={currentCredit}
          >
            <span className="intro2-credit-number">
              {String(currentCredit + 1).padStart(2, "0")}
            </span>

            <div className="intro2-line" />

            <h1>{credits[currentCredit].text}</h1>

            <div className="intro2-line intro2-line-bottom" />
          </div>
        ) : (
          <div className="intro2-ending">
            <span className="intro2-ending-small">
              YOUR NEXT CHAPTER STARTS NOW
            </span>

            <h1>LET'S GO</h1>

            <div className="intro2-ending-star">✦</div>

            <button
              className="intro2-letsgo-button"
              onClick={handleLetsGo}
            >
              PADA BEY
              <span>→</span>
            </button>
          </div>
        )}
      </section>

      {/* Progress indicator */}
      {!finished && (
        <div className="intro2-progress">
          <span>
            {String(currentCredit + 1).padStart(2, "0")}
          </span>

          <div className="intro2-progress-track">
            <div
              className="intro2-progress-fill"
              style={{
                width: `${((currentCredit + 1) / credits.length) * 100}%`,
              }}
            />
          </div>

          <span>10</span>
        </div>
      )}

      <div className="intro2-footer">
        A LITTLE STORY ABOUT SOMEONE SPECIAL
      </div>
    </main>
  );
}

export default IntroPage2;
