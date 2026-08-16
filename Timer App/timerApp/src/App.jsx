import { useState, useEffect } from "react";

import "./App.css";
import bgImage from "./assets/eredrim-the-venerable.avif";

const releaseDate = new Date("2026-08-20T13:00:00Z");

const App = () => {
  const now = new Date();
  const [timeRemaining, setTimeRemaining] = useState(releaseDate - now);

  console.log(timeRemaining);

  const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));

  const hours = Math.floor(
    (timeRemaining % (1000 * 60 * 60 * 24)) / (60 * 60 * 1000),
  );
  const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (60 * 1000));
  const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);

  console.log(`${days}: ${hours}: ${minutes}: ${seconds}`);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTimeRemaining(releaseDate - new Date());
    }, 1000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="countdown" style={{ backgroundImage: `url(${bgImage})` }}>
      <h1>Countdown to Mortal Shell II</h1>
      <div className="countdown-grid">
        <div className="countdown-unit">
          <span className="number">{days}</span>
          <span className="label">Days</span>
        </div>
        <div className="countdown-unit">
          <span className="number">{hours}</span>
          <span className="label">Hours</span>
        </div>
        <div className="countdown-unit">
          <span className="number">{minutes}</span>
          <span className="label">Minutes</span>
        </div>
        <div className="countdown-unit">
          <span className="number">{seconds}</span>
          <span className="label">Seconds</span>
        </div>
      </div>
    </div>
  );
};

export default App;
