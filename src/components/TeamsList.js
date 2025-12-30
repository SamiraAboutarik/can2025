import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import TeamCard from './TeamCard';
import { setTeams } from '../features/teamsSlice';
import teamsData from '../data/teams.json';

const TeamsList = () => {
  const dispatch = useDispatch();
  const teams = useSelector((state) => state.teams.data);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterGroup, setFilterGroup] = useState('all');
  const [sortBy, setSortBy] = useState('ranking');

  useEffect(() => {
    dispatch(setTeams(teamsData));
  }, [dispatch]);

  const filteredTeams = teams.filter(team => {
    const matchesSearch = team.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         team.coach.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGroup = filterGroup === 'all' || team.group === filterGroup;
    return matchesSearch && matchesGroup;
  });

  const sortedTeams = [...filteredTeams].sort((a, b) => {
    switch(sortBy) {
      case 'ranking':
        return a.ranking - b.ranking;
      case 'name':
        return a.name.localeCompare(b.name);
      case 'group':
        return a.group.localeCompare(b.group);
      default:
        return 0;
    }
  });

  const groups = ['all', ...new Set(teams.map(team => team.group))].sort();

  if (teams.length === 0) {
    return (
      <div className="can-loading">
        <div className="can-spinner"></div>
      </div>
    );
  }

  return (
    <div className="fade-in">
      <h1 className="can-page-title">
        <i className="bi bi-people-fill me-3"></i>
        Équipes Participantes
      </h1>

      {/* Filtres et recherche */}
      <div className="row mb-4">
        <div className="col-md-6 mb-3 mb-md-0">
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
              placeholder="Rechercher une équipe ou un entraîneur..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="col-md-3 mb-3 mb-md-0">
          <select
            className="can-form-control"
            value={filterGroup}
            onChange={(e) => setFilterGroup(e.target.value)}
          >
            {groups.map(group => (
              <option key={group} value={group}>
                {group === 'all' ? 'Tous les groupes' : `Groupe ${group}`}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-3">
          <select
            className="can-form-control"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="ranking">Classement FIFA</option>
            <option value="name">Nom A-Z</option>
            <option value="group">Groupe</option>
          </select>
        </div>
      </div>

      {/* Statistiques */}
      <div className="row mb-4">
        <div className="col-6 col-md-3 mb-3">
          <div className="can-card p-3 text-center">
            <h3 className="mb-0" style={{ color: 'var(--can-red)' }}>{teams.length}</h3>
            <small className="text-muted">Équipes</small>
          </div>
        </div>
        <div className="col-6 col-md-3 mb-3">
          <div className="can-card p-3 text-center">
            <h3 className="mb-0" style={{ color: 'var(--can-green)' }}>4</h3>
            <small className="text-muted">Groupes</small>
          </div>
        </div>
        <div className="col-6 col-md-3 mb-3">
          <div className="can-card p-3 text-center">
            <h3 className="mb-0" style={{ color: 'var(--can-gold)' }}>
              {Math.min(...teams.map(t => t.ranking))}
            </h3>
            <small className="text-muted">Meilleur rang</small>
          </div>
        </div>
        <div className="col-6 col-md-3 mb-3">
          <div className="can-card p-3 text-center">
            <h3 className="mb-0" style={{ color: 'var(--text-primary)' }}>
              {Math.max(...teams.map(t => t.ranking))}
            </h3>
            <small className="text-muted">Plus bas rang</small>
          </div>
        </div>
      </div>

      {/* Liste des équipes */}
      {sortedTeams.length > 0 ? (
        <>
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-4">
            {sortedTeams.map(team => (
              <div key={team.id} className="col">
                <TeamCard team={team} />
              </div>
            ))}
          </div>

          {/* Par groupe */}
          <div className="mt-5">
            <h2 className="can-section-title">Équipes par groupe</h2>
            {['A', 'B', 'C', 'D'].map(group => {
              const groupTeams = teams.filter(t => t.group === group);
              return (
                <div key={group} className="mb-4">
                  <div className="d-flex align-items-center mb-3">
                    <span className="can-badge-gold px-3 py-2 me-3">
                      Groupe {group} - {groupTeams.length} équipes
                    </span>
                  </div>
                  <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-3">
                    {groupTeams
                      .sort((a, b) => a.ranking - b.ranking)
                      .map(team => (
                        <div key={team.id} className="col">
                          <div className="can-card p-3">
                            <div className="d-flex align-items-center">
                              <img 
                                src={team.flagUrl}
                                alt={team.name}
                                style={{
                                  width: '40px',
                                  height: '30px',
                                  borderRadius: '4px',
                                  marginRight: '12px'
                                }}
                              />
                              <div>
                                <h6 className="mb-0">{team.name}</h6>
                                <small className="text-muted">#{team.ranking} FIFA</small>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div className="can-empty-state">
          <i className="bi bi-search can-empty-state-icon"></i>
          <h3 className="mb-3">Aucune équipe trouvée</h3>
          <p className="text-muted mb-4">
            Aucune équipe ne correspond à vos critères de recherche.
          </p>
          <button 
            className="can-btn-primary"
            onClick={() => {
              setSearchTerm('');
              setFilterGroup('all');
            }}
          >
            <i className="bi bi-arrow-clockwise me-2"></i>
            Réinitialiser les filtres
          </button>
        </div>
      )}
    </div>
  );
};

export default TeamsList;