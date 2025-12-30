import { createSlice } from '@reduxjs/toolkit';

const loadFavorites = () => {
  try {
    const favorites = localStorage.getItem('canFavorites');
    return favorites ? JSON.parse(favorites) : [];
  } catch (error) {
    console.error('Error loading favorites:', error);
    return [];
  }
};

const saveFavorites = (favorites) => {
  try {
    localStorage.setItem('canFavorites', JSON.stringify(favorites));
  } catch (error) {
    console.error('Error saving favorites:', error);
  }
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: {
    teams: loadFavorites()
  },
  reducers: {
    toggleFavorite: (state, action) => {
      const teamId = action.payload;
      const index = state.teams.indexOf(teamId);
      
      if (index === -1) {
        state.teams.push(teamId);
      } else {
        state.teams.splice(index, 1);
      }
      
      saveFavorites(state.teams);
    },
    clearFavorites: (state) => {
      state.teams = [];
      saveFavorites(state.teams);
    }
  }
});

export const { toggleFavorite, clearFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;