import { createSlice } from '@reduxjs/toolkit';

const matchesSlice = createSlice({
  name: 'matches',
  initialState: {
    data: [],
    loading: false,
    error: null
  },
  reducers: {
    setMatches: (state, action) => {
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

export const { setMatches, setLoading, setError } = matchesSlice.actions;
export default matchesSlice.reducer;