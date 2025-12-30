import React from 'react';

const MatchCard = ({ match, teams }) => {
  const teamA = teams.find(team => team.id === match.teamA_id);
  const teamB = teams.find(team => team.id === match.teamB_id);
  
  const matchDate = new Date(match.date);
  const isCompleted = match.status === 'terminé';
  const isUpcoming = match.status === 'à venir';

  const formatDate = (date) => {
    return date.toLocaleDateString('fr-FR', {
      weekday: 'short',
      day: 'numeric',
      month: 'short'
    });
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="can-card mb-3 fade-in">
      <div className="p-3">
        {/* En-tête du match */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <div className="d-flex align-items-center">
              <i className="bi bi-calendar-event me-2" style={{ color: 'var(--can-gold)' }}></i>
              <span className="fw-bold">{formatDate(matchDate)}</span>
              <span className="ms-3 text-muted">{formatTime(matchDate)}</span>
            </div>
            <div className="mt-1">
              <i className="bi bi-geo-alt me-2" style={{ color: 'var(--can-red)' }}></i>
              <small className="text-muted">{match.venue}</small>
            </div>
          </div>
          
          <div className="d-flex align-items-center">
            <span className={`can-badge ${isCompleted ? 'can-badge-green' : 'can-badge-red'} me-2`}>
              {isCompleted ? 'Terminé' : 'À venir'}
            </span>
            <span className="can-badge-group">
              {match.group}
            </span>
          </div>
        </div>

        {/* Contenu du match */}
        <div className="row align-items-center">
          {/* Équipe A */}
          <div className="col-5 text-center">
            <div className="d-flex flex-column align-items-center">
              <div className="mb-2" style={{ 
                width: '60px', 
                height: '60px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <img 
                  src={teamA?.flagUrl} 
                  alt={teamA?.name}
                  style={{ 
                    maxWidth: '100%',
                    maxHeight: '100%',
                    objectFit: 'contain'
                  }}
                />
              </div>
              <h6 className="mb-0">{teamA?.name}</h6>
              {isCompleted && (
                <div className="mt-2">
                  <span className="fw-bold fs-4" style={{ color: 'var(--can-gold)' }}>
                    {match.scoreA}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Score/Versus */}
          <div className="col-2 text-center">
            {isCompleted ? (
              <div className="score-container">
                <div className="fw-bold fs-2" style={{ color: 'var(--can-gold)' }}>
                  {match.scoreA} - {match.scoreB}
                </div>
                <small className="text-muted d-block mt-1">Score final</small>
              </div>
            ) : isUpcoming ? (
              <div className="vs-container">
                <div className="fw-bold fs-3" style={{ color: 'var(--text-muted)' }}>
                  VS
                </div>
                <small className="text-muted d-block mt-1">À venir</small>
              </div>
            ) : (
              <div className="vs-container">
                <div className="fw-bold fs-3" style={{ color: 'var(--text-muted)' }}>
                  -
                </div>
                <small className="text-muted d-block mt-1">À déterminer</small>
              </div>
            )}
          </div>

          {/* Équipe B */}
          <div className="col-5 text-center">
            <div className="d-flex flex-column align-items-center">
              <div className="mb-2" style={{ 
                width: '60px', 
                height: '60px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <img 
                  src={teamB?.flagUrl} 
                  alt={teamB?.name}
                  style={{ 
                    maxWidth: '100%',
                    maxHeight: '100%',
                    objectFit: 'contain'
                  }}
                />
              </div>
              <h6 className="mb-0">{teamB?.name}</h6>
              {isCompleted && (
                <div className="mt-2">
                  <span className="fw-bold fs-4" style={{ color: 'var(--can-gold)' }}>
                    {match.scoreB}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Détails supplémentaires */}
        {isCompleted && (
          <div className="mt-3 pt-3 border-top border-secondary text-center">
            <small className="text-muted">
              <i className="bi bi-clock-history me-1"></i>
              Match terminé le {matchDate.toLocaleDateString('fr-FR')}
            </small>
          </div>
        )}
        
        {isUpcoming && (
          <div className="mt-3 pt-3 border-top border-secondary">
            <div className="d-flex justify-content-between">
              <small className="text-muted">
                <i className="bi bi-info-circle me-1"></i>
                Billetterie bientôt disponible
              </small>
              <button className="btn btn-sm can-btn-outline">
                <i className="bi bi-bell me-1"></i>
                Rappel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MatchCard;