import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import MatchCard from './MatchCard';
import { setMatches } from '../features/matchesSlice';
import matchesData from '../data/matches.json';

const MatchesList = () => {
  const dispatch = useDispatch();
  const matches = useSelector((state) => state.matches.data);
  const teams = useSelector((state) => state.teams.data);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterGroup, setFilterGroup] = useState('all');
  const [activeView, setActiveView] = useState('list');

  useEffect(() => {
    dispatch(setMatches(matchesData));
  }, [dispatch]);

  const filteredMatches = matches.filter(match => {
    const teamA = teams.find(t => t.id === match.teamA_id);
    const teamB = teams.find(t => t.id === match.teamB_id);
    
    const matchesSearch = searchTerm === '' || 
      (teamA?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
       teamB?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
       match.venue.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = filterStatus === 'all' || match.status === filterStatus;
    const matchesGroup = filterGroup === 'all' || match.group === filterGroup;
    
    return matchesSearch && matchesStatus && matchesGroup;
  });

  const upcomingMatches = filteredMatches.filter(m => m.status === 'à venir');
  const completedMatches = filteredMatches.filter(m => m.status === 'terminé');

  const groups = ['all', ...new Set(matches.map(m => m.group))].sort();
  const stats = {
    total: matches.length,
    upcoming: upcomingMatches.length,
    completed: completedMatches.length,
    venues: [...new Set(matches.map(m => m.venue))].length
  };

  if (matches.length === 0) {
    return (
      <div className="can-loading">
        <div className="can-spinner"></div>
      </div>
    );
  }

  return (
    <div className="fade-in">
      <h1 className="can-page-title">
        <i className="bi bi-calendar-week me-3"></i>
        Calendrier des Matchs
      </h1>

      {/* Statistiques */}
      <div className="row mb-4">
        <div className="col-6 col-md-3 mb-3">
          <div className="can-card p-3 text-center">
            <h3 className="mb-0" style={{ color: 'var(--can-red)' }}>{stats.total}</h3>
            <small className="text-muted">Matchs totaux</small>
          </div>
        </div>
        <div className="col-6 col-md-3 mb-3">
          <div className="can-card p-3 text-center">
            <h3 className="mb-0" style={{ color: 'var(--can-green)' }}>{stats.completed}</h3>
            <small className="text-muted">Terminés</small>
          </div>
        </div>
        <div className="col-6 col-md-3 mb-3">
          <div className="can-card p-3 text-center">
            <h3 className="mb-0" style={{ color: 'var(--can-gold)' }}>{stats.upcoming}</h3>
            <small className="text-muted">À venir</small>
          </div>
        </div>
        <div className="col-6 col-md-3 mb-3">
          <div className="can-card p-3 text-center">
            <h3 className="mb-0" style={{ color: 'var(--text-primary)' }}>{stats.venues}</h3>
            <small className="text-muted">Stades</small>
          </div>
        </div>
      </div>

      {/* Filtres */}
      <div className="row mb-4">
        <div className="col-md-5 mb-3 mb-md-0">
          <div className="input-group">
            <span className="input-group-text" style={{ 
              backgroundColor: 'rgba(255, 215, 0, 0.1)',
              borderColor: 'var(--border-color)',
              color: 'var(--can-gold)'
            }}>
              <i className="bi bi-search"></i>
            </span>
            <input
              type="text"
              className="can-form-control"
              placeholder="Rechercher un match, équipe ou stade..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="col-md-3 mb-3 mb-md-0">
          <select
            className="can-form-control"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">Tous les matchs</option>
            <option value="à venir">À venir</option>
            <option value="terminé">Terminés</option>
          </select>
        </div>

        <div className="col-md-3 mb-3 mb-md-0">
          <select
            className="can-form-control"
            value={filterGroup}
            onChange={(e) => setFilterGroup(e.target.value)}
          >
            {groups.map(group => (
              <option key={group} value={group}>
                {group === 'all' ? 'Toutes phases' : group}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-1">
          <div className="btn-group w-100">
            <button
              className={`btn ${activeView === 'list' ? 'can-btn-primary' : 'btn-outline-secondary'}`}
              onClick={() => setActiveView('list')}
            >
              <i className="bi bi-list"></i>
            </button>
            <button
              className={`btn ${activeView === 'grid' ? 'can-btn-primary' : 'btn-outline-secondary'}`}
              onClick={() => setActiveView('grid')}
            >
              <i className="bi bi-grid"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Liste des matchs */}
      {filteredMatches.length > 0 ? (
        <div>
          {/* Matchs à venir */}
          {upcomingMatches.length > 0 && (
            <div className="mb-5">
              <h2 className="can-section-title">
                <i className="bi bi-clock me-2"></i>
                Matchs à venir ({upcomingMatches.length})
              </h2>
              <div className={activeView === 'grid' ? 'row row-cols-1 row-cols-md-2 g-4' : ''}>
                {upcomingMatches
                  .sort((a, b) => new Date(a.date) - new Date(b.date))
                  .map(match => (
                    <div key={match.id} className={activeView === 'grid' ? 'col' : ''}>
                      <MatchCard match={match} teams={teams} />
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* Matchs terminés */}
          {completedMatches.length > 0 && (
            <div>
              <h2 className="can-section-title">
                <i className="bi bi-check-circle me-2"></i>
                Matchs terminés ({completedMatches.length})
              </h2>
              <div className={activeView === 'grid' ? 'row row-cols-1 row-cols-md-2 g-4' : ''}>
                {completedMatches
                  .sort((a, b) => new Date(b.date) - new Date(a.date))
                  .map(match => (
                    <div key={match.id} className={activeView === 'grid' ? 'col' : ''}>
                      <MatchCard match={match} teams={teams} />
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="can-empty-state">
          <i className="bi bi-calendar-x can-empty-state-icon"></i>
          <h3 className="mb-3">Aucun match trouvé</h3>
          <p className="text-muted mb-4">
            Aucun match ne correspond à vos critères de recherche.
          </p>
          <button 
            className="can-btn-primary"
            onClick={() => {
              setSearchTerm('');
              setFilterStatus('all');
              setFilterGroup('all');
            }}
          >
            <i className="bi bi-arrow-clockwise me-2"></i>
            Réinitialiser les filtres
          </button>
        </div>
      )}

      {/* Calendrier par date */}
      <div className="mt-5">
        <h2 className="can-section-title">
          <i className="bi bi-calendar3 me-2"></i>
          Calendrier par date
        </h2>
        <div className="row">
          {[...new Set(matches.map(match => {
            const date = new Date(match.date);
            return date.toLocaleDateString('fr-FR', { 
              day: 'numeric', 
              month: 'long' 
            });
          }))].sort((a, b) => {
            const dateA = new Date(a);
            const dateB = new Date(b);
            return dateA - dateB;
          }).map(date => (
            <div key={date} className="col-md-4 mb-3">
              <div className="can-card h-100">
                <div className="p-3" style={{ 
                  backgroundColor: 'rgba(255, 215, 0, 0.1)',
                  borderBottom: '2px solid var(--can-gold)'
                }}>
                  <h5 className="mb-0" style={{ color: 'var(--can-gold)' }}>
                    {date} 2025
                  </h5>
                </div>
                <div className="p-3">
                  {matches
                    .filter(match => {
                      const matchDate = new Date(match.date);
                      return matchDate.toLocaleDateString('fr-FR', { 
                        day: 'numeric', 
                        month: 'long' 
                      }) === date;
                    })
                    .map(match => {
                      const teamA = teams.find(t => t.id === match.teamA_id);
                      const teamB = teams.find(t => t.id === match.teamB_id);
                      const matchTime = new Date(match.date).toLocaleTimeString('fr-FR', {
                        hour: '2-digit',
                        minute: '2-digit'
                      });
                      
                      return (
                        <div key={match.id} className="mb-3 pb-3 border-bottom border-secondary">
                          <div className="d-flex justify-content-between align-items-start">
                            <div className="flex-grow-1">
                              <div className="d-flex align-items-center mb-1">
                                <img 
                                  src={teamA?.flagUrl}
                                  alt={teamA?.name}
                                  style={{
                                    width: '20px',
                                    height: '15px',
                                    borderRadius: '2px',
                                    marginRight: '8px'
                                  }}
                                />
                                <span className="small">{teamA?.name}</span>
                                <span className="mx-2 small text-muted">vs</span>
                                <img 
                                  src={teamB?.flagUrl}
                                  alt={teamB?.name}
                                  style={{
                                    width: '20px',
                                    height: '15px',
                                    borderRadius: '2px',
                                    marginRight: '8px'
                                  }}
                                />
                                <span className="small">{teamB?.name}</span>
                              </div>
                              <div className="d-flex align-items-center">
                                <i className="bi bi-clock small me-1" style={{ color: 'var(--text-muted)' }}></i>
                                <small className="text-muted">{matchTime}</small>
                                <i className="bi bi-geo-alt small ms-3 me-1" style={{ color: 'var(--text-muted)' }}></i>
                                <small className="text-muted">{match.venue.split(',')[0]}</small>
                              </div>
                            </div>
                            <span className={`can-badge ${match.status === 'terminé' ? 'can-badge-green' : 'can-badge-red'}`}>
                              {match.status === 'terminé' ? '✓' : '⏰'}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MatchesList;