import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider, useDispatch } from 'react-redux';
import { store } from './app/store';
import { setTeams } from './features/teamsSlice';
import { setMatches } from './features/matchesSlice';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import TeamsList from './components/TeamsList';
import TeamDetails from './components/TeamDetails';
import Matches from './/pages/Matches';
import FavoritesPage from './/pages/FavoritesPage';
import teamsData from './data/teams.json';
import matchesData from './data/matches.json';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './index.css';
import './App.css';

// Composant pour charger les données initiales
const DataLoader = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setTeams(teamsData));
    dispatch(setMatches(matchesData));
  }, [dispatch]);

  return null;
};

function AppContent() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main className="app-content">
          <div className="can-container">
            <DataLoader />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/teams" element={<TeamsList />} />
              <Route path="/teams/:teamId" element={<TeamDetails />} />
              <Route path="/matches" element={<Matches />} />
              <Route path="/favorites" element={<FavoritesPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;