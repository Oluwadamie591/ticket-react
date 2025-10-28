import React from 'react';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

function LandingPage() {
  const navigate = useNavigate();

  return (
  <div className='page-wrapper'>
    <div className="landing-container">
      <div className="decor-circle"></div>

      <section className="hero">
        <h1>Welcome to My Ticket Management App 🎫</h1>
        <p>Manage your tickets with ease and efficiency.</p>

        <div className="hero-buttons">
          <button className="btn-login" onClick={() => navigate('/login')}>
            Log In
          </button>
          <button className="btn-get-started" onClick={() => navigate('/get-started')}>
            Get Started
          </button>
        </div>
      </section>

      <footer className="footer">
        &copy; {new Date().getFullYear()} Ticket Management App. All rights reserved.
      </footer>
    </div>
    </div>
  );
}

export default LandingPage;
