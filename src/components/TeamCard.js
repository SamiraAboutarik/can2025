import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toggleFavorite } from '../features/favoritesSlice';

const TeamCard = ({ team }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const favorites = useSelector((state) => state.favorites.teams);
  const [isHovered, setIsHovered] = useState(false);

  const isFavorite = favorites.includes(team.id);

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    dispatch(toggleFavorite(team.id));
  };

  const handleCardClick = () => {
    navigate(`/teams/${team.id}`);
  };

  return (
    <div 
      className={`can-card fade-in ${isFavorite ? 'border-warning' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
      style={{
        cursor: 'pointer',
        transform: isHovered ? 'translateY(-8px)' : 'translateY(0)',
        borderColor: isFavorite ? 'var(--can-gold)' : undefined
      }}
    >
      <div className="position-relative">
        <div className="p-4 text-center" style={{ 
          backgroundColor: 'rgba(0, 0, 0, 0.2)',
          minHeight: '180px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <img 
            src={team.flagUrl} 
            alt={`Drapeau ${team.name}`}
            style={{ 
              maxHeight: '100px',
              maxWidth: '150px',
              objectFit: 'contain',
              borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
              transition: 'transform 0.3s ease',
              transform: isHovered ? 'scale(1.1)' : 'scale(1)'
            }}
          />
        </div>
        
        <button
          onClick={handleFavoriteClick}
          className="btn btn-sm position-absolute top-0 end-0 m-3"
          style={{
            backgroundColor: isFavorite ? 'var(--can-gold)' : 'rgba(0,0,0,0.5)',
            color: isFavorite ? 'var(--dark-bg)' : 'var(--text-primary)',
            border: 'none',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.3s ease'
          }}
          aria-label={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
        >
          <i className={`bi ${isFavorite ? 'bi-star-fill' : 'bi-star'}`}></i>
        </button>
        
        {isFavorite && (
          <div className="position-absolute top-0 start-0 m-3">
            <span className="can-badge-gold d-flex align-items-center">
              <i className="bi bi-star-fill me-1" style={{ fontSize: '0.6rem' }}></i>
              Favori
            </span>
          </div>
        )}
        
        <span className="position-absolute bottom-0 end-0 m-3 can-badge-group">
          Groupe {team.group}
        </span>
      </div>

      <div className="p-3">
        <h5 className="mb-2" style={{ color: 'var(--text-primary)' }}>
          {team.name}
          {team.ranking <= 20 && (
            <span className="ms-2" style={{ color: 'var(--can-gold)' }}>
              <i className="bi bi-trophy-fill"></i>
            </span>
          )}
        </h5>
        
        <div className="mb-2">
          <small className="text-muted">Entraîneur</small>
          <p className="mb-0" style={{ color: 'var(--can-gold)' }}>
            <i className="bi bi-person-badge me-1"></i>
            {team.coach}
          </p>
        </div>
        
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <small className="text-muted">Classement FIFA</small>
            <h4 className="mb-0" style={{ color: 'var(--can-red)' }}>
              <i className="bi bi-graph-up me-1"></i>
              #{team.ranking}
            </h4>
          </div>
          
          <div className="text-end">
            <small className="text-muted d-block">Statut</small>
            <span className={`can-badge ${team.ranking <= 30 ? 'can-badge-green' : 'can-badge-red'}`}>
              {team.ranking <= 30 ? 'TOP 30' : 'TOP 60'}
            </span>
          </div>
        </div>
      </div>

      <div className="p-3 pt-0">
        <button 
          className="can-btn-outline w-100 d-flex align-items-center justify-content-center"
          onClick={handleCardClick}
        >
          Voir les détails
          <i className="bi bi-arrow-right ms-2"></i>
        </button>
      </div>
    </div>
  );
};

export default TeamCard;