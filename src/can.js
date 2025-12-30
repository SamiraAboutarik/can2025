import React, { useState } from 'react';
import { BookmarkIcon, TrophyIcon, CalendarIcon, UsersIcon, SearchIcon, HomeIcon, StarIcon } from 'lucide-react';

// ============ DONNÉES JSON ============
const teamsData = [
  { id: 1, name: "Maroc", flagUrl: "🇲🇦", coach: "Walid Regragui", ranking: 13, group: "A" },
  { id: 2, name: "Côte d'Ivoire", flagUrl: "🇨🇮", coach: "Jean-Louis Gasset", ranking: 23, group: "A" },
  { id: 3, name: "Sénégal", flagUrl: "🇸🇳", coach: "Aliou Cissé", ranking: 17, group: "B" },
  { id: 4, name: "Égypte", flagUrl: "🇪🇬", coach: "Rui Vitória", ranking: 36, group: "B" },
  { id: 5, name: "Nigéria", flagUrl: "🇳🇬", coach: "José Peseiro", ranking: 28, group: "C" },
  { id: 6, name: "Cameroun", flagUrl: "🇨🇲", coach: "Rigobert Song", ranking: 43, group: "C" },
  { id: 7, name: "Ghana", flagUrl: "🇬🇭", coach: "Chris Hughton", ranking: 58, group: "D" },
  { id: 8, name: "Algérie", flagUrl: "🇩🇿", coach: "Djamel Belmadi", ranking: 33, group: "D" }
];

const playersData = [
  { id: 1, team_id: 1, name: "Achraf Hakimi", position: "Défenseur", number: 2, goals: 2, assists: 5 },
  { id: 2, team_id: 1, name: "Hakim Ziyech", position: "Milieu", number: 7, goals: 3, assists: 4 },
  { id: 3, team_id: 1, name: "Youssef En-Nesyri", position: "Attaquant", number: 9, goals: 5, assists: 1 },
  { id: 4, team_id: 2, name: "Wilfried Zaha", position: "Attaquant", number: 11, goals: 4, assists: 2 },
  { id: 5, team_id: 2, name: "Franck Kessié", position: "Milieu", number: 8, goals: 2, assists: 3 },
  { id: 6, team_id: 3, name: "Sadio Mané", position: "Attaquant", number: 10, goals: 6, assists: 4 },
  { id: 7, team_id: 3, name: "Kalidou Koulibaly", position: "Défenseur", number: 3, goals: 1, assists: 0 },
  { id: 8, team_id: 4, name: "Mohamed Salah", position: "Attaquant", number: 10, goals: 7, assists: 5 },
  { id: 9, team_id: 5, name: "Victor Osimhen", position: "Attaquant", number: 9, goals: 8, assists: 2 },
  { id: 10, team_id: 6, name: "Vincent Aboubakar", position: "Attaquant", number: 10, goals: 5, assists: 3 }
];

const matchesData = [
  { id: 1, date: "2025-01-15", venue: "Stade Mohammed V, Casablanca", teamA_id: 1, teamB_id: 2, scoreA: 2, scoreB: 1, status: "terminé" },
  { id: 2, date: "2025-01-16", venue: "Stade de Tanger", teamA_id: 3, teamB_id: 4, scoreA: 1, scoreB: 1, status: "terminé" },
  { id: 3, date: "2025-01-17", venue: "Stade Adrar, Agadir", teamA_id: 5, teamB_id: 6, scoreA: 3, scoreB: 0, status: "terminé" },
  { id: 4, date: "2025-01-18", venue: "Stade de Marrakech", teamA_id: 7, teamB_id: 8, scoreA: null, scoreB: null, status: "à venir" },
  { id: 5, date: "2025-01-20", venue: "Stade Mohammed V, Casablanca", teamA_id: 1, teamB_id: 3, scoreA: null, scoreB: null, status: "à venir" },
  { id: 6, date: "2025-01-21", venue: "Stade de Tanger", teamA_id: 2, teamB_id: 4, scoreA: null, scoreB: null, status: "à venir" },
  { id: 7, date: "2025-01-22", venue: "Stade Adrar, Agadir", teamA_id: 5, teamB_id: 7, scoreA: null, scoreB: null, status: "à venir" },
  { id: 8, date: "2025-01-23", venue: "Stade de Marrakech", teamA_id: 6, teamB_id: 8, scoreA: null, scoreB: null, status: "à venir" }
];

// ============ COMPOSANT PRINCIPAL ============
export default function CANApp() {
  const [currentPage, setCurrentPage] = useState('teams');
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const toggleFavorite = (teamId) => {
    setFavorites(prev => 
      prev.includes(teamId) 
        ? prev.filter(id => id !== teamId)
        : [...prev, teamId]
    );
  };

  const getTeamById = (id) => teamsData.find(t => t.id === id);
  
  const getPlayersByTeamId = (teamId) => 
    playersData.filter(p => p.team_id === teamId);

  const enrichedMatches = matchesData.map(match => ({
    ...match,
    teamA: getTeamById(match.teamA_id),
    teamB: getTeamById(match.teamB_id)
  }));

  const filteredMatches = enrichedMatches.filter(match =>
    match.teamA.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    match.teamB.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const favoriteTeams = teamsData.filter(team => favorites.includes(team.id));

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)' }}>
      {/* NAVBAR */}
      <nav style={{
        background: 'linear-gradient(135deg, #C1272D 0%, #006233 100%)',
        padding: '1rem 0',
        boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
        position: 'sticky',
        top: 0,
        zIndex: 1000
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <TrophyIcon size={32} color="#FFD700" />
              <h1 style={{ color: 'white', margin: 0, fontSize: '1.5rem', fontWeight: 'bold' }}>CAN 2025</h1>
            </div>
            
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <NavButton 
                active={currentPage === 'teams'} 
                onClick={() => { setCurrentPage('teams'); setSelectedTeam(null); }}
                icon={<HomeIcon size={18} />}
              >
                Équipes
              </NavButton>
              <NavButton 
                active={currentPage === 'matches'} 
                onClick={() => { setCurrentPage('matches'); setSelectedTeam(null); }}
                icon={<CalendarIcon size={18} />}
              >
                Matchs
              </NavButton>
              <NavButton 
                active={currentPage === 'favorites'} 
                onClick={() => { setCurrentPage('favorites'); setSelectedTeam(null); }}
                icon={<StarIcon size={18} />}
              >
                Favoris {favorites.length > 0 && (
                  <span style={{
                    background: '#FFD700',
                    color: '#1a1a1a',
                    borderRadius: '50%',
                    padding: '0.125rem 0.5rem',
                    fontSize: '0.75rem',
                    fontWeight: 'bold',
                    marginLeft: '0.25rem'
                  }}>
                    {favorites.length}
                  </span>
                )}
              </NavButton>
            </div>
          </div>
        </div>
      </nav>

      {/* CONTENU */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1rem' }}>
        {currentPage === 'teams' && !selectedTeam && (
          <TeamsList 
            teams={teamsData} 
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onSelectTeam={setSelectedTeam}
          />
        )}

        {selectedTeam && (
          <TeamDetails 
            team={selectedTeam}
            players={getPlayersByTeamId(selectedTeam.id)}
            isFavorite={favorites.includes(selectedTeam.id)}
            onToggleFavorite={() => toggleFavorite(selectedTeam.id)}
            onBack={() => setSelectedTeam(null)}
          />
        )}

        {currentPage === 'matches' && (
          <MatchesList 
            matches={filteredMatches}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />
        )}

        {currentPage === 'favorites' && (
          <Favorites 
            teams={favoriteTeams}
            onToggleFavorite={toggleFavorite}
            onSelectTeam={setSelectedTeam}
          />
        )}
      </div>

      {/* FOOTER */}
      <footer style={{
        background: '#1a1a1a',
        color: 'white',
        textAlign: 'center',
        padding: '2rem 1rem',
        marginTop: '3rem',
        borderTop: '3px solid #FFD700'
      }}>
        <p style={{ margin: 0, fontSize: '0.9rem' }}>
          🏆 Coupe d'Afrique des Nations 2025 - Maroc 🇲🇦
        </p>
        <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.8rem', color: '#888' }}>
          Développé avec ❤️ pour l'OFPPT
        </p>
      </footer>
    </div>
  );
}

// ============ COMPOSANTS ============

function NavButton({ active, onClick, children, icon }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: active ? '#FFD700' : 'rgba(255,255,255,0.1)',
        color: active ? '#1a1a1a' : 'white',
        border: 'none',
        padding: '0.5rem 1rem',
        borderRadius: '25px',
        cursor: 'pointer',
        fontWeight: active ? 'bold' : 'normal',
        transition: 'all 0.3s',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        fontSize: '0.9rem'
      }}
      onMouseEnter={(e) => {
        if (!active) {
          e.target.style.background = 'rgba(255,255,255,0.2)';
          e.target.style.transform = 'translateY(-2px)';
        }
      }}
      onMouseLeave={(e) => {
        if (!active) {
          e.target.style.background = 'rgba(255,255,255,0.1)';
          e.target.style.transform = 'translateY(0)';
        }
      }}
    >
      {icon}
      {children}
    </button>
  );
}

function TeamsList({ teams, favorites, onToggleFavorite, onSelectTeam }) {
  return (
    <div>
      <h2 style={{ color: 'white', marginBottom: '2rem', textAlign: 'center', fontSize: '2rem' }}>
        🏆 Équipes Participantes
      </h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '1.5rem'
      }}>
        {teams.map(team => (
          <TeamCard
            key={team.id}
            team={team}
            isFavorite={favorites.includes(team.id)}
            onToggleFavorite={() => onToggleFavorite(team.id)}
            onSelect={() => onSelectTeam(team)}
          />
        ))}
      </div>
    </div>
  );
}

function TeamCard({ team, isFavorite, onToggleFavorite, onSelect }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        background: 'linear-gradient(135deg, #2d2d2d 0%, #3d3d3d 100%)',
        borderRadius: '15px',
        padding: '1.5rem',
        cursor: 'pointer',
        transition: 'all 0.3s',
        transform: isHovered ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)',
        boxShadow: isHovered 
          ? '0 12px 24px rgba(255, 215, 0, 0.3)' 
          : '0 4px 8px rgba(0,0,0,0.3)',
        border: isHovered ? '2px solid #FFD700' : '2px solid transparent',
        position: 'relative'
      }}
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite();
        }}
        style={{
          position: 'absolute',
          top: '1rem',
          right: '1rem',
          background: isFavorite ? '#FFD700' : 'rgba(255,255,255,0.1)',
          border: 'none',
          borderRadius: '50%',
          width: '40px',
          height: '40px',
          cursor: 'pointer',
          transition: 'all 0.3s',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <StarIcon 
          size={20} 
          fill={isFavorite ? '#1a1a1a' : 'none'} 
          color={isFavorite ? '#1a1a1a' : 'white'}
        />
      </button>

      <div onClick={onSelect} style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>{team.flagUrl}</div>
        <h3 style={{ color: 'white', marginBottom: '0.5rem', fontSize: '1.3rem' }}>{team.name}</h3>
        <p style={{ color: '#FFD700', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
          Coach: {team.coach}
        </p>
        <div style={{
          background: 'rgba(193, 39, 45, 0.2)',
          padding: '0.5rem',
          borderRadius: '8px',
          display: 'inline-block'
        }}>
          <p style={{ color: '#C1272D', margin: 0, fontWeight: 'bold' }}>
            🏅 Classement FIFA: #{team.ranking}
          </p>
        </div>
        <p style={{ color: '#888', fontSize: '0.85rem', marginTop: '0.5rem' }}>
          Groupe {team.group}
        </p>
      </div>
    </div>
  );
}

function TeamDetails({ team, players, isFavorite, onToggleFavorite, onBack }) {
  return (
    <div>
      <button
        onClick={onBack}
        style={{
          background: 'rgba(255,255,255,0.1)',
          color: 'white',
          border: 'none',
          padding: '0.75rem 1.5rem',
          borderRadius: '25px',
          cursor: 'pointer',
          marginBottom: '2rem',
          fontSize: '1rem',
          transition: 'all 0.3s'
        }}
      >
        ← Retour
      </button>

      <div style={{
        background: 'linear-gradient(135deg, #2d2d2d 0%, #3d3d3d 100%)',
        borderRadius: '15px',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 8px 16px rgba(0,0,0,0.3)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{ fontSize: '5rem' }}>{team.flagUrl}</div>
            <div>
              <h1 style={{ color: 'white', margin: '0 0 0.5rem 0', fontSize: '2.5rem' }}>{team.name}</h1>
              <p style={{ color: '#FFD700', fontSize: '1.1rem', margin: 0 }}>Coach: {team.coach}</p>
              <p style={{ color: '#C1272D', fontSize: '1rem', margin: '0.5rem 0 0 0', fontWeight: 'bold' }}>
                🏅 Classement FIFA: #{team.ranking} | Groupe {team.group}
              </p>
            </div>
          </div>
          
          <button
            onClick={onToggleFavorite}
            style={{
              background: isFavorite ? '#FFD700' : 'rgba(255,255,255,0.1)',
              color: isFavorite ? '#1a1a1a' : 'white',
              border: 'none',
              padding: '1rem 2rem',
              borderRadius: '25px',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: 'bold',
              transition: 'all 0.3s',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            <StarIcon size={20} fill={isFavorite ? '#1a1a1a' : 'none'} />
            {isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
          </button>
        </div>
      </div>

      <h2 style={{ color: 'white', marginBottom: '1.5rem', fontSize: '2rem' }}>
        👥 Effectif de l'équipe
      </h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '1.5rem'
      }}>
        {players.map(player => (
          <div
            key={player.id}
            style={{
              background: 'linear-gradient(135deg, #2d2d2d 0%, #3d3d3d 100%)',
              borderRadius: '12px',
              padding: '1.5rem',
              boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
              border: '1px solid rgba(255, 215, 0, 0.2)'
            }}
          >
            <div style={{
              background: 'rgba(193, 39, 45, 0.2)',
              borderRadius: '8px',
              padding: '0.5rem',
              marginBottom: '1rem',
              textAlign: 'center'
            }}>
              <span style={{
                color: '#FFD700',
                fontSize: '2rem',
                fontWeight: 'bold'
              }}>
                #{player.number}
              </span>
            </div>
            
            <h3 style={{ color: 'white', marginBottom: '0.5rem', fontSize: '1.1rem' }}>
              {player.name}
            </h3>
            <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '1rem' }}>
              {player.position}
            </p>
            
            <div style={{ display: 'flex', justifyContent: 'space-around', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem' }}>
              <div style={{ textAlign: 'center' }}>
                <p style={{ color: '#FFD700', fontSize: '1.5rem', margin: 0, fontWeight: 'bold' }}>
                  {player.goals}
                </p>
                <p style={{ color: '#888', fontSize: '0.75rem', margin: 0 }}>Buts</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <p style={{ color: '#006233', fontSize: '1.5rem', margin: 0, fontWeight: 'bold' }}>
                  {player.assists}
                </p>
                <p style={{ color: '#888', fontSize: '0.75rem', margin: 0 }}>Passes</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MatchesList({ matches, searchTerm, onSearchChange }) {
  return (
    <div>
      <h2 style={{ color: 'white', marginBottom: '1.5rem', textAlign: 'center', fontSize: '2rem' }}>
        📅 Calendrier des Matchs
      </h2>

      <div style={{
        background: 'rgba(255,255,255,0.05)',
        borderRadius: '12px',
        padding: '1rem',
        marginBottom: '2rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem'
      }}>
        <SearchIcon size={20} color="#FFD700" />
        <input
          type="text"
          placeholder="Rechercher une équipe..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          style={{
            flex: 1,
            background: 'transparent',
            border: 'none',
            color: 'white',
            fontSize: '1rem',
            outline: 'none'
          }}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {matches.map(match => (
          <div
            key={match.id}
            style={{
              background: 'linear-gradient(135deg, #2d2d2d 0%, #3d3d3d 100%)',
              borderRadius: '12px',
              padding: '1.5rem',
              boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
              border: match.status === 'terminé' ? '2px solid rgba(0, 98, 51, 0.3)' : '2px solid rgba(193, 39, 45, 0.3)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div>
                <p style={{ color: '#FFD700', margin: 0, fontSize: '0.9rem' }}>
                  📍 {match.venue}
                </p>
                <p style={{ color: '#888', margin: '0.25rem 0 0 0', fontSize: '0.85rem' }}>
                  📅 {new Date(match.date).toLocaleDateString('fr-FR', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
              
              <span style={{
                background: match.status === 'terminé' ? '#006233' : '#C1272D',
                color: 'white',
                padding: '0.5rem 1rem',
                borderRadius: '20px',
                fontSize: '0.85rem',
                fontWeight: 'bold'
              }}>
                {match.status === 'terminé' ? '✓ TERMINÉ' : '⏰ À VENIR'}
              </span>
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
              flexWrap: 'wrap'
            }}>
              <div style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>{match.teamA.flagUrl}</div>
                <h3 style={{ color: 'white', margin: 0, fontSize: '1.2rem' }}>{match.teamA.name}</h3>
              </div>

              <div style={{
                background: match.status === 'terminé' ? 'rgba(0, 98, 51, 0.2)' : 'rgba(193, 39, 45, 0.2)',
                borderRadius: '12px',
                padding: '1rem 1.5rem',
                minWidth: '120px',
                textAlign: 'center'
              }}>
                {match.status === 'terminé' ? (
                  <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#FFD700' }}>
                    {match.scoreA} - {match.scoreB}
                  </div>
                ) : (
                  <div style={{ fontSize: '1.5rem', color: '#888' }}>VS</div>
                )}
              </div>

              <div style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>{match.teamB.flagUrl}</div>
                <h3 style={{ color: 'white', margin: 0, fontSize: '1.2rem' }}>{match.teamB.name}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Favorites({ teams, onToggleFavorite, onSelectTeam }) {
  if (teams.length === 0) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '4rem 2rem',
        background: 'linear-gradient(135deg, #2d2d2d 0%, #3d3d3d 100%)',
        borderRadius: '15px'
      }}>
        <StarIcon size={64} color="#888" style={{ marginBottom: '1rem' }} />
        <h2 style={{ color: 'white', marginBottom: '1rem' }}>Aucune équipe favorite</h2>
        <p style={{ color: '#888' }}>Ajoutez des équipes à vos favoris pour les retrouver ici !</p>
      </div>
    );
  }

  return (
    <div>
      <h2 style={{ color: 'white', marginBottom: '2rem', textAlign: 'center', fontSize: '2rem' }}>
        ⭐ Mes Équipes Favorites
      </h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '1.5rem'
      }}>
        {teams.map(team => (
          <TeamCard
            key={team.id}
            team={team}
            isFavorite={true}
            onToggleFavorite={() => onToggleFavorite(team.id)}
            onSelect={() => onSelectTeam(team)}
          />
        ))}
      </div>
    </div>
  );
}