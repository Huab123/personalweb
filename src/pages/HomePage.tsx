import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

interface ViewData {
  totalViews: number;
}

const HomePage: React.FC = () => {
  const [viewCount, setViewCount] = useState<number>(0);
  const [sessionViews, setSessionViews] = useState<number>(0);
  const [currentTime, setCurrentTime] = useState<string>(new Date().toLocaleTimeString());
  const hasIncremented = useRef(false);

  const API_URL = "/api/views";

  useEffect(() => {
    // Increment session views once per page load
    if (!hasIncremented.current) {
      const storedSessionViews = parseInt(localStorage.getItem("sessionViews") || "0", 10);
      const newSessionViews = storedSessionViews + 1;
      setSessionViews(newSessionViews);
      localStorage.setItem("sessionViews", newSessionViews.toString());
      hasIncremented.current = true;
    }

    // Increment total views in the database
    fetch(API_URL, { method: "POST" })
      .then(res => res.json())
      .then((data: ViewData) => setViewCount(data.totalViews))
      .catch(err => console.error("Error fetching views:", err));

    // Update current time every second
    const timer = setInterval(() => setCurrentTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatViewCount = (count: number) => count.toLocaleString();

  return (
    <div className="container-wrapper-column">
      <div className="page-container">
        <div className="home-hero">
          <h1>Hi, I'm Alayas Hu</h1>
          <p className="home-subtitle">
            Discover my journey, projects, and passions
          </p>
          <div>
            <Link href="/about" className="cta-button">Learn About Me</Link>
            <Link href="/projects" className="cta-button">View Projects</Link>
          </div>
        </div>
        <div className="page-content">
          <img src="/icon.png" className="home-image" alt="Profile" />
        </div>
      </div>

      <div className="page-container">
        <div className="view-counter-section">
          <h2 className="view-counter-title">📊 Site Analytics</h2>
          <div className="view-counter-grid">
            <div className="view-counter-card">
              <div className="counter-icon">👁️</div>
              <div className="counter-value">{formatViewCount(viewCount)}</div>
              <div className="counter-label">Total Page Views</div>
            </div>
            <div className="view-counter-card">
              <div className="counter-icon">🔄</div>
              <div className="counter-value">{sessionViews}</div>
              <div className="counter-label">Your Session Views</div>
            </div>
            <div className="view-counter-card">
              <div className="counter-icon">⏰</div>
              <div className="counter-value">{currentTime}</div>
              <div className="counter-label">Current Time</div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .view-counter-section { padding: 1rem; }
        .view-counter-title { text-align: center; font-size: 2rem; color: #9ff06f; margin-bottom: 2rem; font-weight: 600; }
        .view-counter-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin-bottom: 2rem; }
        .view-counter-card { background: linear-gradient(135deg, rgba(159, 240, 111, 0.1) 0%, rgba(42, 82, 190, 0.1) 100%); border: 1px solid rgba(159, 240, 111, 0.3); border-radius: 8px; padding: 1.5rem; text-align: center; transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease; cursor: default; position: relative; overflow: hidden; }
        .counter-icon { font-size: 2rem; margin-bottom: 0.5rem; animation: bounce 2s infinite; }
        @keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        .counter-value { font-size: 2rem; font-weight: bold; margin: 0.5rem 0; background: linear-gradient(135deg, #9ff06f 0%, #9ff000 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .counter-label { font-size: 0.9rem; color: #A3A3A3; font-weight: 500; text-transform: uppercase; letter-spacing: 1px; }
        @media (max-width: 768px) {
          .view-counter-grid { grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem; }
          .view-counter-title { font-size: 1.5rem; }
          .counter-value { font-size: 1.5rem; }
          .counter-icon { font-size: 1.5rem; }
        }
      `}</style>
    </div>
  );
};

export default HomePage;

