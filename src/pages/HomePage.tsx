import React from "react";
import { Link } from "react-router-dom";

const HomePage: React.FC = () => {
  return (
    <div className="page-container">
      <div className="home-hero">
        <h1>Welcome to My Personal Website</h1>
        <p className="home-subtitle">
          Discover my journey, projects, and passions
        </p>
        <div>
          <Link to="/about" className="cta-button">
            Learn About Me
          </Link>
          <Link to="/projects" className="cta-button">
            View Projects
          </Link>
        </div>
      </div>
      <div className="page-content">
        <p>
          This is your homepage. Customize this content to introduce yourself
          and make a great first impression on visitors.
        </p>
      </div>
    </div>
  );
};

export default HomePage;

