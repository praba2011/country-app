import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="hero-container">
      <div className="hero-content">
        <span className="hero-badge">Discover the Planet</span>
        <h1 className="hero-title">
          Explore Every Country <br />
          <span>Right From Your Screen</span>
        </h1>
        <p className="hero-subtitle">
          Get instant access to real-time data on over 250 countries. Search by names, currency, capitals, locations, and view interactive maps seamlessly.
        </p>
        <div className="hero-actions">
          <Link to="/explore" className="btn-primary">
            Start Exploring &rarr;
          </Link>
          <Link to="/about" className="btn-secondary">
            Learn More
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;