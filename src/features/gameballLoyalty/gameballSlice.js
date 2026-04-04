import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_URL = import.meta.env.VITE_API_URL;
const TIERS_KEY = 'gameball_tiers';

function loadTiers() {
  const tiers = localStorage.getItem(TIERS_KEY);
  return tiers ? JSON.parse(tiers) : [];
}

export const fetchTiersConfig = createAsyncThunk(
  'gameball/fetchTiersConfig',
  async (_, { rejectWithValue }) => {
    const response = await fetch(`${API_URL}/api/loyalty/configurations/tiers`);
    const data = await response.json();
    if (!response.ok) return rejectWithValue(data.error);
    return data.map(({ name, icon, minProgress }) => ({ name, icon, minProgress }));
  }
);

const gameballSlice = createSlice({
  name: 'gameball',
  initialState: {
    tiers: loadTiers(),
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTiersConfig.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchTiersConfig.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.tiers = action.payload;
        localStorage.setItem(TIERS_KEY, JSON.stringify(action.payload));
      })
      .addCase(fetchTiersConfig.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export default gameballSlice.reducer;


