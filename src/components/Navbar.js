import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Navbar = () => {
  const favorites = useSelector((state) => state.favorites.teams);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top" style={{
      background: 'linear-gradient(135deg, var(--can-red) 0%, var(--can-green) 100%)',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
      padding: '1rem 0'
    }}>
      <div className="can-container">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <i className="bi bi-trophy-fill me-2" style={{ color: 'var(--can-gold)', fontSize: '1.5rem' }}></i>
          <span style={{ 
            fontWeight: 'bold', 
            fontSize: '1.5rem',
            textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
          }}>
            CAN 2025
          </span>
          <span className="ms-2" style={{ fontSize: '1rem', opacity: '0.9' }}>🇲🇦</span>
        </Link>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
          style={{ borderColor: 'rgba(255, 215, 0, 0.5)' }}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item mx-2">
              <Link className="nav-link d-flex align-items-center" to="/">
                <i className="bi bi-house-door me-1"></i>
                <span>Accueil</span>
              </Link>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link d-flex align-items-center" to="/teams">
                <i className="bi bi-people me-1"></i>
                <span>Équipes</span>
              </Link>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link d-flex align-items-center" to="/matches">
                <i className="bi bi-calendar-event me-1"></i>
                <span>Matchs</span>
              </Link>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link d-flex align-items-center position-relative" to="/favorites">
                <i className="bi bi-star me-1"></i>
                <span>Favoris</span>
                {favorites.length > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill" 
                        style={{
                          backgroundColor: 'var(--can-gold)',
                          color: 'var(--dark-bg)',
                          fontSize: '0.6rem',
                          padding: '0.2rem 0.4rem'
                        }}>
                    {favorites.length}
                  </span>
                )}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;