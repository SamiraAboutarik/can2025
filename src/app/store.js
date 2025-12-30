import { configureStore } from "@reduxjs/toolkit";
import teamsReducer from "../features/teamsSlice";
import matchesReducer from "../features/matchesSlice";
import favoritesReducer from "../features/favoritesSlice";

export const store = configureStore({
  reducer: {
    teams: teamsReducer,
    matches: matchesReducer,
    favorites: favoritesReducer,
  },
});
