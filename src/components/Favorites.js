import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { clearFavorites } from '../features/favoritesSlice';
import TeamCard from './TeamCard';

const Favorites = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const favorites = useSelector((state) => state.favorites.teams);
  const teams = useSelector((state) => state.teams.data);
  
  const favoriteTeams = teams.filter(team => favorites.includes(team.id));

  const handleClearFavorites = () => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer tous vos favoris ?')) {
      dispatch(clearFavorites());
    }
  };

  if (favorites.length === 0) {
    return (
      <div className="can-empty-state fade-in">
        <i className="bi bi-star can-empty-state-icon"></i>
        <h3 className="mb-3">Aucune équipe favorite</h3>
        <p className="text-muted mb-4">
          Vous n'avez pas encore ajouté d'équipe à vos favoris.
        </p>
        <button 
          className="can-btn-primary"
          onClick={() => navigate('/teams')}
        >
          <i className="bi bi-people me-2"></i>
          Parcourir les équipes
        </button>
      </div>
    );
  }

  return (
    <div className="fade-in">
      <h1 className="can-page-title">
        <i className="bi bi-star-fill me-3"></i>
        Mes Équipes Favorites
      </h1>

      {/* En-tête */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <div className="can-card d-inline-block px-3 py-2 me-3">
            <span className="fw-bold" style={{ color: 'var(--can-gold)' }}>
              {favoriteTeams.length}
            </span>
            <span className="text-muted ms-2">équipes favorites</span>
          </div>
          <div className="can-card d-inline-block px-3 py-2">
            <span className="fw-bold" style={{ color: 'var(--can-green)' }}>
              {Math.min(...favoriteTeams.map(t => t.ranking))}
            </span>
            <span className="text-muted ms-2">meilleur classement</span>
          </div>
        </div>
        
        <button
          className="btn btn-outline-danger"
          onClick={handleClearFavorites}
        >
          <i className="bi bi-trash me-2"></i>
          Tout supprimer
        </button>
      </div>

      {/* Statistiques */}
      <div className="row mb-4">
        <div className="col-md-4 mb-3">
          <div className="can-card p-3">
            <div className="d-flex align-items-center">
              <div className="me-3">
                <i className="bi bi-award" style={{ fontSize: '2rem', color: 'var(--can-gold)' }}></i>
              </div>
              <div>
                <h4 className="mb-0" style={{ color: 'var(--can-gold)' }}>
                  {(favoriteTeams.reduce((sum, team) => sum + team.ranking, 0) / favoriteTeams.length).toFixed(0)}
                </h4>
                <small className="text-muted">Classement moyen</small>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-md-4 mb-3">
          <div className="can-card p-3">
            <div className="d-flex align-items-center">
              <div className="me-3">
                <i className="bi bi-diagram-3" style={{ fontSize: '2rem', color: 'var(--can-green)' }}></i>
              </div>
              <div>
                <h4 className="mb-0" style={{ color: 'var(--can-green)' }}>
                  {[...new Set(favoriteTeams.map(t => t.group))].length}
                </h4>
                <small className="text-muted">Groupes différents</small>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-md-4 mb-3">
          <div className="can-card p-3">
            <div className="d-flex align-items-center">
              <div className="me-3">
                <i className="bi bi-trophy" style={{ fontSize: '2rem', color: 'var(--can-red)' }}></i>
              </div>
              <div>
                <h4 className="mb-0" style={{ color: 'var(--can-red)' }}>
                  {favoriteTeams.filter(t => t.ranking <= 20).length}
                </h4>
                <small className="text-muted">Top 20 mondial</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Liste des équipes favorites */}
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-4">
        {favoriteTeams.map(team => (
          <div key={team.id} className="col">
            <TeamCard team={team} />
          </div>
        ))}
      </div>

      {/* Répartition par groupe */}
      <div className="mt-5">
        <h2 className="can-section-title">
          <i className="bi bi-pie-chart me-2"></i>
          Répartition par groupe
        </h2>
        <div className="row">
          {['A', 'B', 'C', 'D'].map(group => {
            const groupTeams = favoriteTeams.filter(t => t.group === group);
            if (groupTeams.length === 0) return null;
            
            return (
              <div key={group} className="col-md-6 col-lg-3 mb-3">
                <div className="can-card h-100">
                  <div className="p-3">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h5 className="mb-0">Groupe {group}</h5>
                      <span className="can-badge-gold">{groupTeams.length} équipes</span>
                    </div>
                    {groupTeams.map(team => (
                      <div key={team.id} className="d-flex align-items-center mb-2 pb-2 border-bottom border-secondary">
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
                        <div className="flex-grow-1">
                          <div className="small">{team.name}</div>
                          <small className="text-muted">#{team.ranking} FIFA</small>
                        </div>
                        <i className="bi bi-star-fill" style={{ color: 'var(--can-gold)' }}></i>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Classement des favoris */}
      <div className="mt-5">
        <h2 className="can-section-title">
          <i className="bi bi-sort-down me-2"></i>
          Classement de vos favoris
        </h2>
        <div className="can-card">
          <div className="p-3">
            <div className="table-responsive">
              <table className="table table-dark table-hover mb-0">
                <thead>
                  <tr>
                    <th style={{ color: 'var(--can-gold)' }}>#</th>
                    <th style={{ color: 'var(--can-gold)' }}>Équipe</th>
                    <th style={{ color: 'var(--can-gold)' }}>Groupe</th>
                    <th style={{ color: 'var(--can-gold)' }}>Classement FIFA</th>
                    <th style={{ color: 'var(--can-gold)' }}>Entraîneur</th>
                    <th style={{ color: 'var(--can-gold)' }}></th>
                  </tr>
                </thead>
                <tbody>
                  {favoriteTeams
                    .sort((a, b) => a.ranking - b.ranking)
                    .map((team, index) => (
                      <tr key={team.id}>
                        <td className="fw-bold" style={{ color: 'var(--can-gold)' }}>{index + 1}</td>
                        <td>
                          <div className="d-flex align-items-center">
                            <img 
                              src={team.flagUrl}
                              alt={team.name}
                              style={{
                                width: '25px',
                                height: '15px',
                                borderRadius: '2px',
                                marginRight: '10px'
                              }}
                            />
                            <span>{team.name}</span>
                          </div>
                        </td>
                        <td>
                          <span className="can-badge-group">Groupe {team.group}</span>
                        </td>
                        <td className="fw-bold" style={{ color: 'var(--can-red)' }}>#{team.ranking}</td>
                        <td>{team.coach}</td>
                        <td>
                          <i className="bi bi-star-fill" style={{ color: 'var(--can-gold)' }}></i>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Favorites;