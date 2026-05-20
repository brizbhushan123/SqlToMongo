import { createAsyncThunk } from '@reduxjs/toolkit';
import { adminApiWithToken,adminApi } from '../../api/apiStore';

export const adminProfile = createAsyncThunk('authentication/profile', async () => {
    try {
        const response = await adminApiWithToken.get('/user-profile');
        return response.data;
    } catch (error) {
        return error.response.data; 
    }
});

export const loginAdmin = createAsyncThunk('authentication/login', async (credentials) => {
    try {
        const response = await adminApi.post('/sign-in', credentials);
        return response.data;
    } catch (error) {
        return error.response.data; 
    }
});
export const logoutAdmin = createAsyncThunk('authentication/logout', async () => {
    try {
        const response = await adminApiWithToken.post('/sign-out');
        return response.data;
    } catch (error) {
        return error.response.data; 
    }
});
export const authDetails = createAsyncThunk('authentication/protected', async () => {
    try {
        const response = await adminApiWithToken.get('/protected');
        return response.data;
    } catch (error) {
        return error.response.data; 
    }
});

export const adminGetProfile = createAsyncThunk('profile/getProfile', async(credentials) => {
    try {
        
        const response = await adminApiWithToken.get('/profiles',{
            params: credentials
          });
        return response.data;
    } catch (error) {
        return error.response.data; 
    }
});
export const adminUpdateProfile = createAsyncThunk('profile/updateProfile', async(credentials)=>{
    try {
        const response = await adminApiWithToken.put('/profiles', credentials);
       return response.data;
    } catch (error) {
        console.log(error.response.data);
        return error.response.data; 
    }
})
