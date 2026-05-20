// authenticationSlice.js
import { createSlice } from '@reduxjs/toolkit';
import { adminProfile, loginAdmin, logoutAdmin,authDetails } from '../../../actions/admin/adminProfileActions';

const initialProfile = {
  userName: null,
  userId: null,
  userEmail: null,
};

const initialState = {
  isLoggedIn: false,
  error: null,
  token: null,
  status: null,
  profile: { ...initialProfile },
};

export const authenticationSlice = createSlice({
  name: 'authentication',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Login Pending
    builder.addCase(loginAdmin.pending, (state) => {
      state.status = 'loading';
    });

    // Login Fulfilled
    builder.addCase(loginAdmin.fulfilled, (state, action) => {
      const { error, token } = action.payload;

      if (error) {
        Object.assign(state, {
          token: null,
          isLoggedIn: false,
          error,
          status: null,
          profile: { ...initialProfile },
        });
      } else {
        localStorage.setItem('token', token);
        Object.assign(state, {
          token,
          isLoggedIn: false, // <-- Is this intentional? Normally should be `true` after login.
          error: null,
          status: null,
          profile: { ...initialProfile }, // You may want to load actual profile here if available
        });
      }
    });

    // Login Rejected
    builder.addCase(loginAdmin.rejected, (state, action) => {
      state.status = 'failed';
      state.error = action.error.message;
    });

    // Admin Profile Fulfilled
    builder.addCase(adminProfile.fulfilled, (state, action) => {
      const { error, profile } = action.payload;

      if (error || (profile && profile.error)) {
        Object.assign(state, {
          token: null,
          isLoggedIn: false,
          error: error || profile.error,
          status: 'success',
          profile: { ...initialProfile },
        });
      } else {
        Object.assign(state, {
          token: localStorage.getItem('token'),
          isLoggedIn: true,
          error: null,
          status: 'success',
          profile,
        });
      }
    });

    // Logout Fulfilled
    builder.addCase(logoutAdmin.fulfilled, (state, action) => {
      localStorage.removeItem('token');
      Object.assign(state, {
        token: null,
        isLoggedIn: false,
        error: action.payload?.error || null,
        status: 'success',
        profile: { ...initialProfile },
      });
    });

    builder.addCase(authDetails.pending, (state, action) => {
     
      Object.assign(state, {
        auth:{},
        status: 'pendding',
      });
    });
    builder.addCase(authDetails.fulfilled, (state, action) => {
     console.log(action.payload,'awanish');
     const {user} = action.payload;
      Object.assign(state, {
        auth:user,
        status: 'failed',
      });
    });
   
    builder.addCase(authDetails.rejected, (state, action) => {
     
      Object.assign(state, {
        auth:{},
        status: 'failed',
      });
    });
  },
});


export default authenticationSlice.reducer;
