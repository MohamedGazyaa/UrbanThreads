import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchTiersConfig } from '../gameballLoyalty/gameballSlice';

const API_URL = import.meta.env.VITE_API_URL;

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'auth_user';
const LOYALTY_KEY = 'auth_loyalty';

function saveSession(token, user) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem(LOYALTY_KEY);
}

function loadSession() {
  const token = localStorage.getItem(TOKEN_KEY);
  const user = localStorage.getItem(USER_KEY);
  const loyalty = localStorage.getItem(LOYALTY_KEY);
  return token && user ? { token, user: JSON.parse(user), loyalty: loyalty ? JSON.parse(loyalty) : null } : null;
}

export const fetchLoyaltyBalance = createAsyncThunk(
  'auth/fetchLoyaltyBalance',
  async ({ token: tokenArg, userId: userIdArg } = {}, { getState, rejectWithValue }) => {
    const state = getState().auth;
    const token = tokenArg ?? state.token;
    const userId = userIdArg ?? state.user?.id;
    const headers = { Authorization: `Bearer ${token}` };
    const [balanceRes, tierRes] = await Promise.all([
      fetch(`${API_URL}/api/loyalty/${userId}/balance`, { headers }),
      fetch(`${API_URL}/api/loyalty/${userId}/tier-progress`, { headers }),
    ]);
    const [balanceData, tierData] = await Promise.all([balanceRes.json(), tierRes.json()]);
    console.log('[fetchLoyaltyBalance] balance:', balanceData, 'tier:', tierData, 'tierOk:', tierRes.ok);
    if (!balanceRes.ok) return rejectWithValue(balanceData.error);
    return { balance: balanceData, tier: tierRes.ok ? tierData : null };
  }
);

export const writeReview = createAsyncThunk(
  'auth/writeReview',
  async ({ productId, productName, rating, description, hasImage }, { getState, rejectWithValue }) => {
    const { token, user } = getState().auth;
    const response = await fetch(`${API_URL}/api/events`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        customerId: user.id,
        eventName: 'write_review',
        eventData: { productId, productName, rating, description, hasImage },
      }),
    });
    const data = await response.json();
    if (!response.ok) return rejectWithValue(data.error);
    return data;
  }
);

export const updateProfile = createAsyncThunk(
  'auth/updateProfile',
  async (profileData, { getState, rejectWithValue }) => {
    const { token, user } = getState().auth;
    const response = await fetch(`${API_URL}/api/profile/complete`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ customerId: user.id, ...profileData }),
    });
    const data = await response.json();
    if (!response.ok) return rejectWithValue(data.error);
    const updatedUser = { ...user, ...profileData };
    saveSession(token, updatedUser);
    return updatedUser;
  }
);

export const login = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue, dispatch }) => {
    const response = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await response.json();
    if (!response.ok) return rejectWithValue(data.error);
    saveSession(data.token, data.user);
    dispatch(fetchLoyaltyBalance({ token: data.token, userId: data.user.id }));
    dispatch(fetchTiersConfig());
    return data;
  }
);

export const register = createAsyncThunk(
  'auth/register',
  async ({ email, nickname, password }, { rejectWithValue, dispatch }) => {
    const response = await fetch(`${API_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, nickname, password }),
    });
    const data = await response.json();
    if (!response.ok) return rejectWithValue(data.error);
    saveSession(data.token, data.user);
    dispatch(fetchLoyaltyBalance({ token: data.token, userId: data.user.id }));
    dispatch(fetchTiersConfig());
    return data;
  }
);

const session = loadSession();

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: session?.user ?? null,
    token: session?.token ?? null,
    loyalty: session?.loyalty ?? null,
    status: 'idle',
    error: null,
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.loyalty = null;
      state.status = 'idle';
      state.error = null;
      clearSession();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })

      .addCase(register.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(register.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })

      .addCase(fetchLoyaltyBalance.fulfilled, (state, action) => {
        const { balance, tier } = action.payload;
        const loyalty = {
          availablePointsBalance: balance.avaliablePointsBalance,
          availablePointsValue: balance.avaliablePointsValue,
          currentTier: tier ? { name: tier.current.name, icon: tier.current.icon, target: tier.current.minPorgress } : null,
          nextTier: tier?.next ? { name: tier.next.name, icon: tier.next.icon, target: tier.next.minPorgress } : null,
          tierProgress: tier?.progress ?? null,
        };
        state.loyalty = loyalty;
        localStorage.setItem(LOYALTY_KEY, JSON.stringify(loyalty));
      })

      .addCase(updateProfile.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
