import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { loginApi, registerApi, updateProfileApi } from '../store/authService';

interface User {
  id: string; username: string; email: string; firstName: string; lastName: string; role: string;
}

interface AuthState {
  user: User | null; token: string | null; loading: boolean; error: string | null;
}

const initialState: AuthState = {
  user: null,
  token: localStorage.getItem('token'),
  loading: false,
  error: null,
};

export const login = createAsyncThunk('auth/login',
  async ({ username, password }: { username: string; password: string }, { rejectWithValue }) => {
    try {
      const data = await loginApi(username, password);
      localStorage.setItem('token', data.token);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || 'Hiba történt');
    }
  }
);

export const register = createAsyncThunk('auth/register',
  async (userData: { username: string; email: string; password: string; firstName: string; lastName: string }, { rejectWithValue }) => {
    try {
      const data = await registerApi(userData);
      localStorage.setItem('token', data.token);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || 'Hiba történt');
    }
  }
);

export const updateProfile = createAsyncThunk('auth/updateProfile',
  async (userData: { username?: string; firstName?: string; lastName?: string; password?: string }, { rejectWithValue }) => {
    try { return await updateProfileApi(userData); }
    catch (err: any) { return rejectWithValue(err.response?.data?.message || 'Hiba történt'); }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => { state.user = null; state.token = null; localStorage.removeItem('token'); },
    clearError: (state) => { state.error = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(login.fulfilled, (state, action) => { state.loading = false; state.user = action.payload.user; state.token = action.payload.token; })
      .addCase(login.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; })
      .addCase(register.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(register.fulfilled, (state, action) => { state.loading = false; state.user = action.payload.user; state.token = action.payload.token; })
      .addCase(register.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; })
      .addCase(updateProfile.fulfilled, (state, action) => { state.user = action.payload; })
      .addCase(updateProfile.rejected, (state, action) => { state.error = action.payload as string; });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;
