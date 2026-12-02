
import React, { useRef } from "react";
import "./Hype.css";

function Hype({ onNext }) {
  const videoRef = useRef(null);

  const handleVideoEnd = () => {
    onNext?.();
  };

  return (
    <section className="hype-page">
      <video
        ref={videoRef}
        className="hype-video"
        src={`${import.meta.env.BASE_URL}videos/video-1.mp4`}
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={handleVideoEnd}
      />

      <div className="hype-overlay">
        <div className="hype-title">
          <span className="hype-label">GET READY</span>
          <h1>HYPE</h1>
          <span className="hype-subtitle">
            THE STORY IS ABOUT TO BEGIN
          </span>
        </div>

        <button
          className="hype-skip"
          type="button"
          onClick={onNext}
        >
          SKIP INTRO <span>↗</span>
        </button>
      </div>
    </section>
  );
}

export default Hype;
