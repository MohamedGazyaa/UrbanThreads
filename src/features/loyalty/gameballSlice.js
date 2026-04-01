import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_URL = import.meta.env.VITE_API_URL;

// For logged-in users: fetch a secure hash from our backend, then init the widget.
// For guests: skip the hash fetch and init with no playerUniqueId.
export const initGameball = createAsyncThunk(
  'gameball/init',
  async ({ playerUniqueId, playerAttributes } = {}, { rejectWithValue }) => {
    if (typeof window.GbSdk === 'undefined') {
      return rejectWithValue('Gameball SDK not loaded');
    }

    let sessionToken;

    if (playerUniqueId) {
      const response = await fetch(`${API_URL}/api/customers/${playerUniqueId}/hash`);
      if (!response.ok) return rejectWithValue('Failed to fetch session token');
      const data = await response.json();
      sessionToken = data.hash ?? data.sessionToken;
    }

    window.GbSdk.init({
      APIKey: import.meta.env.VITE_GAMEBALL_API_KEY,
      lang: 'en',
      playerUniqueId: playerUniqueId ?? '',
      playerAttributes: playerAttributes ?? {},
      ...(sessionToken && { sessionToken }),
    });

    return { playerUniqueId: playerUniqueId ?? null };
  }
);

const gameballSlice = createSlice({
  name: 'gameball',
  initialState: {
    status: 'idle',
    error: null,
    playerUniqueId: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(initGameball.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(initGameball.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.playerUniqueId = action.payload.playerUniqueId;
      })
      .addCase(initGameball.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export default gameballSlice.reducer;
