import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto" style={{
      backgroundColor: 'var(--dark-bg)',
      borderTop: '3px solid var(--can-gold)',
      padding: '3rem 0 1.5rem'
    }}>
      <div className="can-container">
        <div className="row">
          <div className="col-lg-4 mb-4 mb-lg-0">
            <h5 className="mb-3" style={{ color: 'var(--can-gold)' }}>
              <i className="bi bi-trophy-fill me-2"></i>
              CAN 2025 Maroc
            </h5>
            <p className="text-muted" style={{ color: 'var(--text-secondary)' }}>
              Suivez toute l'actualité de la Coupe d'Afrique des Nations 2025.
              Tous les matchs, toutes les équipes, tous les résultats.
            </p>
          </div>
          
          <div className="col-lg-4 mb-4 mb-lg-0">
            <h5 className="mb-3" style={{ color: 'var(--can-gold)' }}>
              <i className="bi bi-link me-2"></i>
              Navigation
            </h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="/" className="text-decoration-none" style={{ color: 'var(--text-secondary)' }}>
                  <i className="bi bi-chevron-right me-1"></i>
                  Accueil
                </a>
              </li>
              <li className="mb-2">
                <a href="/teams" className="text-decoration-none" style={{ color: 'var(--text-secondary)' }}>
                  <i className="bi bi-chevron-right me-1"></i>
                  Équipes
                </a>
              </li>
              <li className="mb-2">
                <a href="/matches" className="text-decoration-none" style={{ color: 'var(--text-secondary)' }}>
                  <i className="bi bi-chevron-right me-1"></i>
                  Matchs
                </a>
              </li>
              <li>
                <a href="/favorites" className="text-decoration-none" style={{ color: 'var(--text-secondary)' }}>
                  <i className="bi bi-chevron-right me-1"></i>
                  Favoris
                </a>
              </li>
            </ul>
          </div>
          
          <div className="col-lg-4">
            <h5 className="mb-3" style={{ color: 'var(--can-gold)' }}>
              <i className="bi bi-info-circle me-2"></i>
              Information
            </h5>
            <div className="mb-2" style={{ color: 'var(--text-secondary)' }}>
              <i className="bi bi-calendar-event me-2"></i>
              Janvier - Février 2025
            </div>
            <div className="mb-2" style={{ color: 'var(--text-secondary)' }}>
              <i className="bi bi-geo-alt me-2"></i>
              Maroc
            </div>
            <div style={{ color: 'var(--text-secondary)' }}>
              <i className="bi bi-flag me-2"></i>
              24 Équipes participantes
            </div>
          </div>
        </div>
        
        <hr style={{ 
          borderColor: 'rgba(255, 255, 255, 0.1)', 
          margin: '2rem 0',
          opacity: '0.3'
        }} />
        
        <div className="row">
          <div className="col-md-12 text-center">
            <p className="mb-0" style={{ color: 'var(--text-muted)' }}>
              &copy; {currentYear} Coupe d'Afrique des Nations 2025 - Projet développé pour l'OFPPT
            </p>
            <div className="mt-2">
              <span className="me-3" style={{ color: 'var(--can-red)' }}>🇲🇦</span>
              <span style={{ color: 'var(--can-green)' }}>Avec la participation de 24 nations africaines</span>
              <span className="ms-3" style={{ color: 'var(--can-gold)' }}>🏆</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;