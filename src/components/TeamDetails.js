import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toggleFavorite } from '../features/favoritesSlice';
import playersData from '../data/players.json';

const TeamDetails = () => {
  const { teamId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const teams = useSelector((state) => state.teams.data);
  const favorites = useSelector((state) => state.favorites.teams);
  const [activeTab, setActiveTab] = useState('players');
  
  const team = teams.find(t => t.id === parseInt(teamId));
  const teamPlayers = playersData.filter(p => p.team_id === parseInt(teamId));
  const isFavorite = favorites.includes(parseInt(teamId));
  
  if (!team) {
    return (
      <div className="text-center py-5">
        <div className="can-empty-state">
          <i className="bi bi-emoji-frown can-empty-state-icon"></i>
          <h3 className="mb-3">Équipe non trouvée</h3>
          <button 
            className="can-btn-primary"
            onClick={() => navigate('/teams')}
          >
            <i className="bi bi-arrow-left me-2"></i>
            Retour aux équipes
          </button>
        </div>
      </div>
    );
  }
  
  const stats = {
    totalGoals: teamPlayers.reduce((sum, player) => sum + player.goals, 0),
    totalAssists: teamPlayers.reduce((sum, player) => sum + player.assists, 0),
    averageAge: (teamPlayers.reduce((sum, player) => sum + (player.age || 25), 0) / teamPlayers.length).toFixed(1),
    positions: {
      Gardien: teamPlayers.filter(p => p.position.includes('Gardien')).length,
      Défenseur: teamPlayers.filter(p => p.position.includes('Défenseur')).length,
      Milieu: teamPlayers.filter(p => p.position.includes('Milieu')).length,
      Attaquant: teamPlayers.filter(p => p.position.includes('Attaquant')).length
    }
  };

  const handleToggleFavorite = () => {
    dispatch(toggleFavorite(team.id));
  };

  return (
    <div className="fade-in">
      {/* Bouton retour */}
      <button 
        className="btn can-btn-outline mb-4"
        onClick={() => navigate('/teams')}
      >
        <i className="bi bi-arrow-left me-2"></i>
        Retour aux équipes
      </button>

      {/* Header de l'équipe */}
      <div className="can-card mb-4">
        <div className="p-4">
          <div className="row align-items-center">
            <div className="col-md-3 text-center mb-4 mb-md-0">
              <img 
                src={team.flagUrl} 
                alt={team.name}
                className="img-fluid"
                style={{ 
                  maxHeight: '120px',
                  borderRadius: '10px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
                }}
              />
            </div>
            
            <div className="col-md-9">
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <h1 className="mb-2" style={{ color: 'var(--can-gold)' }}>{team.name}</h1>
                  <div className="d-flex align-items-center mb-3">
                    <span className="can-badge-gold me-3">
                      Groupe {team.group}
                    </span>
                    <span className="can-badge-red">
                      Classement FIFA: #{team.ranking}
                    </span>
                  </div>
                </div>
                
                <button
                  onClick={handleToggleFavorite}
                  className="btn"
                  style={{
                    backgroundColor: isFavorite ? 'var(--can-gold)' : 'transparent',
                    color: isFavorite ? 'var(--dark-bg)' : 'var(--can-gold)',
                    border: `2px solid ${isFavorite ? 'var(--can-gold)' : 'var(--can-gold)'}`,
                    borderRadius: '50%',
                    width: '50px',
                    height: '50px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                  aria-label={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
                >
                  <i className={`bi ${isFavorite ? 'bi-star-fill' : 'bi-star'}`} style={{ fontSize: '1.2rem' }}></i>
                </button>
              </div>
              
              <div className="mb-3">
                <small className="text-muted">Entraîneur</small>
                <h4 className="mb-0" style={{ color: 'var(--text-primary)' }}>
                  <i className="bi bi-person-badge me-2"></i>
                  {team.coach}
                </h4>
              </div>
              
              <p className="text-muted mb-0">
                <i className="bi bi-info-circle me-2"></i>
                {team.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Statistiques rapides */}
      <div className="row mb-4">
        <div className="col-6 col-md-3 mb-3">
          <div className="can-card p-3 text-center">
            <i className="bi bi-bullseye mb-2" style={{ color: 'var(--can-red)', fontSize: '1.5rem' }}></i>
            <h3 className="mb-0">{stats.totalGoals}</h3>
            <small className="text-muted">Buts totaux</small>
          </div>
        </div>
        <div className="col-6 col-md-3 mb-3">
          <div className="can-card p-3 text-center">
            <i className="bi bi-share mb-2" style={{ color: 'var(--can-green)', fontSize: '1.5rem' }}></i>
            <h3 className="mb-0">{stats.totalAssists}</h3>
            <small className="text-muted">Passes décisives</small>
          </div>
        </div>
        <div className="col-6 col-md-3 mb-3">
          <div className="can-card p-3 text-center">
            <i className="bi bi-people mb-2" style={{ color: 'var(--can-gold)', fontSize: '1.5rem' }}></i>
            <h3 className="mb-0">{stats.averageAge}</h3>
            <small className="text-muted">Âge moyen</small>
          </div>
        </div>
        <div className="col-6 col-md-3 mb-3">
          <div className="can-card p-3 text-center">
            <i className="bi bi-person-badge mb-2" style={{ color: 'var(--text-primary)', fontSize: '1.5rem' }}></i>
            <h3 className="mb-0">{teamPlayers.length}</h3>
            <small className="text-muted">Joueurs</small>
          </div>
        </div>
      </div>

      {/* Onglets */}
      <div className="mb-4">
        <ul className="nav nav-tabs" style={{ borderBottomColor: 'var(--border-color)' }}>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === 'players' ? 'active' : ''}`}
              onClick={() => setActiveTab('players')}
              style={{
                color: activeTab === 'players' ? 'var(--can-gold)' : 'var(--text-muted)',
                borderColor: activeTab === 'players' ? 'var(--can-gold) var(--can-gold) transparent' : 'transparent'
              }}
            >
              <i className="bi bi-people me-2"></i>
              Effectif ({teamPlayers.length})
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === 'stats' ? 'active' : ''}`}
              onClick={() => setActiveTab('stats')}
              style={{
                color: activeTab === 'stats' ? 'var(--can-gold)' : 'var(--text-muted)',
                borderColor: activeTab === 'stats' ? 'var(--can-gold) var(--can-gold) transparent' : 'transparent'
              }}
            >
              <i className="bi bi-graph-up me-2"></i>
              Statistiques
            </button>
          </li>
        </ul>
      </div>

      {/* Contenu des onglets */}
      {activeTab === 'players' ? (
        <div>
          {teamPlayers.length > 0 ? (
            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
              {teamPlayers
                .sort((a, b) => a.number - b.number)
                .map(player => (
                  <div key={player.id} className="col">
                    <div className="can-card h-100">
                      <div className="p-3">
                        {/* En-tête joueur */}
                        <div className="d-flex justify-content-between align-items-start mb-3">
                          <div>
                            <span className="can-badge-red px-3 py-1">
                              #{player.number}
                            </span>
                            <h5 className="mt-2 mb-1">{player.name}</h5>
                            <small className="text-muted">{player.position}</small>
                          </div>
                          <div className="text-end">
                            <small className="text-muted">Âge</small>
                            <div className="fw-bold">{player.age} ans</div>
                          </div>
                        </div>
                        
                        {/* Photo */}
                        <div className="text-center mb-3">
                          <img 
                            src={player.photoUrl} 
                            alt={player.name}
                            className="rounded"
                            style={{ 
                              width: '100%',
                              maxWidth: '200px',
                              height: '150px',
                              objectFit: 'cover'
                            }}
                          />
                        </div>
                        
                        {/* Statistiques */}
                        <div className="row text-center mb-3">
                          <div className="col-6">
                            <div className="p-2" style={{ backgroundColor: 'rgba(193, 39, 45, 0.1)', borderRadius: '8px' }}>
                              <div className="fw-bold fs-4" style={{ color: 'var(--can-red)' }}>
                                {player.goals}
                              </div>
                              <small className="text-muted">Buts</small>
                            </div>
                          </div>
                          <div className="col-6">
                            <div className="p-2" style={{ backgroundColor: 'rgba(0, 98, 51, 0.1)', borderRadius: '8px' }}>
                              <div className="fw-bold fs-4" style={{ color: 'var(--can-green)' }}>
                                {player.assists}
                              </div>
                              <small className="text-muted">Passes</small>
                            </div>
                          </div>
                        </div>
                        
                        {/* Club */}
                        <div className="mt-3">
                          <small className="text-muted">Club</small>
                          <div className="d-flex align-items-center mt-1">
                            <i className="bi bi-building me-2" style={{ color: 'var(--can-gold)' }}></i>
                            <span>{player.club}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          ) : (
            <div className="can-empty-state">
              <i className="bi bi-person-x can-empty-state-icon"></i>
              <h3 className="mb-3">Aucun joueur disponible</h3>
              <p className="text-muted">
                Les informations sur les joueurs ne sont pas encore disponibles pour cette équipe.
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="row">
          <div className="col-md-6 mb-4 mb-md-0">
            <div className="can-card h-100">
              <div className="p-3">
                <h5 className="mb-3" style={{ color: 'var(--can-gold)' }}>
                  <i className="bi bi-pie-chart me-2"></i>
                  Répartition par poste
                </h5>
                {Object.entries(stats.positions).map(([position, count]) => (
                  <div key={position} className="mb-3">
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <span>{position}</span>
                      <span className="fw-bold">{count} joueurs</span>
                    </div>
                    <div className="progress" style={{ height: '8px' }}>
                      <div 
                        className="progress-bar" 
                        role="progressbar" 
                        style={{ 
                          width: `${(count / teamPlayers.length) * 100}%`,
                          backgroundColor: position === 'Gardien' ? 'var(--can-red)' :
                                        position === 'Défenseur' ? 'var(--can-green)' :
                                        position === 'Milieu' ? 'var(--can-gold)' : '#6c757d'
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="col-md-6">
            <div className="can-card h-100">
              <div className="p-3">
                <h5 className="mb-3" style={{ color: 'var(--can-gold)' }}>
                  <i className="bi bi-bar-chart me-2"></i>
                  Statistiques d'équipe
                </h5>
                <div className="row">
                  <div className="col-6 mb-3">
                    <div className="text-center">
                      <div className="fw-bold fs-2" style={{ color: 'var(--can-red)' }}>
                        {stats.totalGoals}
                      </div>
                      <small className="text-muted">Buts totaux</small>
                    </div>
                  </div>
                  <div className="col-6 mb-3">
                    <div className="text-center">
                      <div className="fw-bold fs-2" style={{ color: 'var(--can-green)' }}>
                        {stats.totalAssists}
                      </div>
                      <small className="text-muted">Passes totales</small>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="text-center">
                      <div className="fw-bold fs-2" style={{ color: 'var(--can-gold)' }}>
                        {(stats.totalGoals / teamPlayers.length).toFixed(1)}
                      </div>
                      <small className="text-muted">Buts/joueur</small>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="text-center">
                      <div className="fw-bold fs-2" style={{ color: 'var(--text-primary)' }}>
                        {(stats.totalAssists / teamPlayers.length).toFixed(1)}
                      </div>
                      <small className="text-muted">Passes/joueur</small>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4">
                  <h6 className="mb-2">Performance globale</h6>
                  <div className="d-flex align-items-center">
                    <div className="flex-grow-1 me-3">
                      <div className="progress" style={{ height: '10px' }}>
                        <div 
                          className="progress-bar" 
                          role="progressbar" 
                          style={{ 
                            width: `${(team.ranking / 100) * 100}%`,
                            backgroundColor: team.ranking <= 20 ? 'var(--can-green)' :
                                          team.ranking <= 40 ? 'var(--can-gold)' : 'var(--can-red)'
                          }}
                        ></div>
                      </div>
                    </div>
                    <span className="fw-bold" style={{
                      color: team.ranking <= 20 ? 'var(--can-green)' :
                             team.ranking <= 40 ? 'var(--can-gold)' : 'var(--can-red)'
                    }}>
                      Top {team.ranking <= 20 ? '20' : team.ranking <= 40 ? '40' : '60'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamDetails;