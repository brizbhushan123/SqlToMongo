import { createSlice } from '@reduxjs/toolkit';
import { adminGetProfile, adminUpdateProfile } from '../../../actions/admin/adminProfileActions';
import { setError, setLoading,setSuccess } from '../../../utils/reduxHelpers';
const initialState = {
  rows: [],
  totalCount: null,
  status: null,
  error: null,
};

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Get Profile
      .addCase(adminGetProfile.pending,setLoading)
      .addCase(adminGetProfile.fulfilled, (state, action) => {
        const { rows, totalCount } = action.payload.data;
        setSuccess(state, { rows, totalCount });
      })
      .addCase(adminGetProfile.rejected, setError)
      .addCase(adminUpdateProfile.pending,setLoading)
      .addCase(adminUpdateProfile.fulfilled, (state) => {
        setSuccess(state);
      })
      .addCase(adminUpdateProfile.rejected,setError);
  },
});

export default profileSlice.reducer;
