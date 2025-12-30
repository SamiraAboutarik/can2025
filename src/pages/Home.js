import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  const teams = useSelector((state) => state.teams.data);
  const matches = useSelector((state) => state.matches.data);
  const favorites = useSelector((state) => state.favorites.teams);

  const stats = {
    totalTeams: teams.length,
    upcomingMatches: matches.filter(m => m.status === 'à venir').length,
    completedMatches: matches.filter(m => m.status === 'terminé').length,
    favoritesCount: favorites.length
  };

  const topTeams = [...teams].sort((a, b) => a.ranking - b.ranking).slice(0, 4);
  const upcomingMatches = [...matches]
    .filter(m => m.status === 'à venir')
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3);

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <div className="text-center mb-5">
        <div className="mb-4">
          <h1 className="display-4 fw-bold" style={{ 
            color: 'var(--can-gold)',
            textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
          }}>
            Coupe d'Afrique des Nations 2025
          </h1>
          <h2 className="h3" style={{ color: 'var(--text-primary)' }}>
            <span style={{ color: 'var(--can-red)' }}>🇲🇦</span> Maroc
          </h2>
          <p className="lead mt-3" style={{ color: 'var(--text-secondary)' }}>
            Suivez en direct tous les matchs, équipes et résultats du plus grand tournoi de football africain
          </p>
        </div>
        
        <div className="d-flex justify-content-center flex-wrap gap-3 mb-4">
          <button 
            className="can-btn-primary px-4 py-2"
            onClick={() => navigate('/teams')}
          >
            <i className="bi bi-people-fill me-2"></i>
            Voir les équipes
          </button>
          <button 
            className="can-btn-outline px-4 py-2"
            onClick={() => navigate('/matches')}
          >
            <i className="bi bi-calendar-week me-2"></i>
            Calendrier des matchs
          </button>
          <button 
            className="btn btn-warning px-4 py-2"
            onClick={() => navigate('/favorites')}
          >
            <i className="bi bi-star-fill me-2"></i>
            Mes favoris ({stats.favoritesCount})
          </button>
        </div>
      </div>

      {/* Statistiques */}
      <div className="row mb-5">
        <div className="col-6 col-md-3 mb-3">
          <div className="can-card p-3 text-center">
            <h2 className="mb-0" style={{ color: 'var(--can-red)' }}>{stats.totalTeams}</h2>
            <small className="text-muted">Équipes participantes</small>
          </div>
        </div>
        <div className="col-6 col-md-3 mb-3">
          <div className="can-card p-3 text-center">
            <h2 className="mb-0" style={{ color: 'var(--can-green)' }}>{stats.upcomingMatches}</h2>
            <small className="text-muted">Matchs à venir</small>
          </div>
        </div>
        <div className="col-6 col-md-3 mb-3">
          <div className="can-card p-3 text-center">
            <h2 className="mb-0" style={{ color: 'var(--can-gold)' }}>{stats.completedMatches}</h2>
            <small className="text-muted">Matchs joués</small>
          </div>
        </div>
        <div className="col-6 col-md-3 mb-3">
          <div className="can-card p-3 text-center">
            <h2 className="mb-0" style={{ color: 'var(--text-primary)' }}>24</h2>
            <small className="text-muted">Nations africaines</small>
          </div>
        </div>
      </div>

      <div className="row">
        {/* Top équipes */}
        <div className="col-lg-6 mb-5 mb-lg-0">
          <div className="can-card h-100">
            <div className="p-3 border-bottom border-secondary" style={{ 
              backgroundColor: 'rgba(255, 215, 0, 0.1)'
            }}>
              <h4 className="mb-0" style={{ color: 'var(--can-gold)' }}>
                <i className="bi bi-trophy me-2"></i>
                Top 4 des équipes
              </h4>
            </div>
            <div className="p-3">
              {topTeams.map((team, index) => (
                <div key={team.id} className={`d-flex align-items-center mb-3 pb-3 ${index < topTeams.length - 1 ? 'border-bottom border-secondary' : ''}`}>
                  <div className="me-3">
                    <div className="rounded-circle d-flex align-items-center justify-content-center" 
                         style={{ 
                           width: '40px', 
                           height: '40px',
                           backgroundColor: index === 0 ? 'var(--can-gold)' : 
                                         index === 1 ? 'silver' : 
                                         index === 2 ? '#cd7f32' : 'var(--card-bg)',
                           color: index < 3 ? 'var(--dark-bg)' : 'var(--text-primary)',
                           fontWeight: 'bold'
                         }}>
                      {index + 1}
                    </div>
                  </div>
                  <div className="flex-grow-1">
                    <div className="d-flex align-items-center">
                      <img 
                        src={team.flagUrl}
                        alt={team.name}
                        style={{
                          width: '30px',
                          height: '20px',
                          borderRadius: '3px',
                          marginRight: '10px'
                        }}
                      />
                      <h6 className="mb-0">{team.name}</h6>
                    </div>
                    <small className="text-muted">#{team.ranking} FIFA • Groupe {team.group}</small>
                  </div>
                  <button 
                    className="btn btn-sm can-btn-outline"
                    onClick={() => navigate(`/teams/${team.id}`)}
                  >
                    <i className="bi bi-eye"></i>
                  </button>
                </div>
              ))}
              <button 
                className="btn can-btn-primary w-100 mt-2"
                onClick={() => navigate('/teams')}
              >
                <i className="bi bi-arrow-right me-2"></i>
                Voir toutes les équipes
              </button>
            </div>
          </div>
        </div>

        {/* Prochains matchs */}
        <div className="col-lg-6">
          <div className="can-card h-100">
            <div className="p-3 border-bottom border-secondary" style={{ 
              backgroundColor: 'rgba(193, 39, 45, 0.1)'
            }}>
              <h4 className="mb-0" style={{ color: 'var(--can-red)' }}>
                <i className="bi bi-clock me-2"></i>
                Prochains matchs
              </h4>
            </div>
            <div className="p-3">
              {upcomingMatches.length > 0 ? (
                <>
                  {upcomingMatches.map((match, index) => {
                    const teamA = teams.find(t => t.id === match.teamA_id);
                    const teamB = teams.find(t => t.id === match.teamB_id);
                    const matchDate = new Date(match.date);
                    
                    return (
                      <div key={match.id} className={`mb-3 pb-3 ${index < upcomingMatches.length - 1 ? 'border-bottom border-secondary' : ''}`}>
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <small className="text-muted">
                            <i className="bi bi-calendar me-1"></i>
                            {matchDate.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' })}
                          </small>
                          <small className="text-muted">
                            <i className="bi bi-clock me-1"></i>
                            {matchDate.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                          </small>
                        </div>
                        <div className="d-flex align-items-center justify-content-between">
                          <div className="d-flex align-items-center">
                            <img 
                              src={teamA?.flagUrl}
                              alt={teamA?.name}
                              style={{
                                width: '25px',
                                height: '15px',
                                borderRadius: '2px',
                                marginRight: '8px'
                              }}
                            />
                            <span className="small">{teamA?.name}</span>
                          </div>
                          <div className="px-3">
                            <span className="badge bg-secondary">VS</span>
                          </div>
                          <div className="d-flex align-items-center">
                            <span className="small me-2">{teamB?.name}</span>
                            <img 
                              src={teamB?.flagUrl}
                              alt={teamB?.name}
                              style={{
                                width: '25px',
                                height: '15px',
                                borderRadius: '2px'
                              }}
                            />
                          </div>
                        </div>
                        <div className="mt-2 text-center">
                          <small className="text-muted">
                            <i className="bi bi-geo-alt me-1"></i>
                            {match.venue}
                          </small>
                        </div>
                      </div>
                    );
                  })}
                  <button 
                    className="btn can-btn-primary w-100 mt-2"
                    onClick={() => navigate('/matches')}
                  >
                    <i className="bi bi-calendar-week me-2"></i>
                    Voir tout le calendrier
                  </button>
                </>
              ) : (
                <div className="text-center py-4">
                  <i className="bi bi-calendar-x" style={{ fontSize: '3rem', color: 'var(--text-muted)' }}></i>
                  <p className="mt-2 text-muted">Aucun match à venir</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Information CAN */}
      <div className="mt-5">
        <div className="can-card">
          <div className="p-4">
            <h3 className="mb-3" style={{ color: 'var(--can-gold)' }}>
              <i className="bi bi-info-circle me-2"></i>
              À propos de la CAN 2025
            </h3>
            <div className="row">
              <div className="col-md-4 mb-3">
                <div className="text-center p-3">
                  <i className="bi bi-trophy" style={{ fontSize: '2rem', color: 'var(--can-gold)' }}></i>
                  <h5 className="mt-2 mb-1">Tournoi prestigieux</h5>
                  <p className="small text-muted mb-0">
                    La 34ème édition de la Coupe d'Afrique des Nations
                  </p>
                </div>
              </div>
              <div className="col-md-4 mb-3">
                <div className="text-center p-3">
                  <i className="bi bi-flag" style={{ fontSize: '2rem', color: 'var(--can-red)' }}></i>
                  <h5 className="mt-2 mb-1">Au Maroc</h5>
                  <p className="small text-muted mb-0">
                    Deuxième édition organisée au Royaume du Maroc
                  </p>
                </div>
              </div>
              <div className="col-md-4 mb-3">
                <div className="text-center p-3">
                  <i className="bi bi-people" style={{ fontSize: '2rem', color: 'var(--can-green)' }}></i>
                  <h5 className="mt-2 mb-1">24 équipes</h5>
                  <p className="small text-muted mb-0">
                    Les meilleures sélections du continent africain
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-3">
              <p className="text-muted mb-0">
                <i className="bi bi-lightbulb me-2"></i>
                Cette application vous permet de suivre en temps réel toutes les informations sur la CAN 2025 : 
                équipes, joueurs, matchs, résultats et statistiques. Ajoutez vos équipes préférées pour 
                un suivi personnalisé !
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;