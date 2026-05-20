import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { adminApiWithToken } from "../../../api/apiStore";

// Async thunk to fetch profile
export const getProfile = createAsyncThunk(
  "admin/fetchProfile",
  async (_, { rejectWithValue }) => {
    try {
      const response = await adminApiWithToken.post('/profile', []);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

const initialState = {
  token: null,
  isAuthenticated: false,
  status: 'idle', // idle | loading | succeeded | failed
  userDetails: {
    userName: null,
    userId: null,
    userEmail: null,
    error: null,
  }
};

const adminAuthSlice = createSlice({
  name: "Auth",
  initialState,
  reducers: {
    setToken: (state, action) => {
      state.token = action.payload;
      state.isAuthenticated = true;
      localStorage.setItem('token', action.payload);
    },
    removeToken: (state) => {
      state.token = null;
      state.isAuthenticated = false;
      state.userDetails = {
        userName: null,
        userId: null,
        userEmail: null,
        error: null
      };
      localStorage.removeItem('token');
    },
    setUser: (state, action) => {
      state.userDetails = {
        ...state.userDetails,
        ...action.payload,
        error: null
      };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getProfile.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(getProfile.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.userDetails = {
          ...action.payload.profile,
          error: null
        };
      })
      .addCase(getProfile.rejected, (state, action) => {
        state.status = 'failed';
        state.userDetails.error = action.payload?.message || 'Server Error';
      });
  }
});

export const { setToken, removeToken, setUser } = adminAuthSlice.actions;
export default adminAuthSlice.reducer;
