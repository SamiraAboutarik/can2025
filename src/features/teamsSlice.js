import { createSlice } from '@reduxjs/toolkit';

const teamsSlice = createSlice({
  name: 'teams',
  initialState: {
    data: [],
    loading: false,
    error: null
  },
  reducers: {
    setTeams: (state, action) => {
      state.data = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    }
  }
});

export const { setTeams, setLoading, setError } = teamsSlice.actions;
export default teamsSlice.reducer;