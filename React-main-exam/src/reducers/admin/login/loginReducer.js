import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { adminApi }  from '../../../api/apiStore'

export const fetchadminLogin = createAsyncThunk('admin/fetchadminLogin',async(credentials)=>{
    try {
        const response = await adminApi.post('/login', credentials);
        return response.data;
    } catch (error) {
        return error.response.data; 
    }
});

const initialState = {
    token:null,
    status: 'idle',
    error:null,
}

const loginSlice = createSlice({
    name:'admin',
    initialState,
    reducers:{
        logOut:(state)=>{
            state.status = 'logout';
            state.token = null;
            state.error = null;
        }
    },
    extraReducers:(builder)=>{
        builder.addCase(fetchadminLogin.pending,(state)=>{
            state.status = 'loading';
        });
        builder.addCase(fetchadminLogin.fulfilled,(state, action)=>{
            state.status = 'succeeded';
            state.token = (!action.payload.token)?null:action.payload.token;
            state.error = (!action.payload.error)?null:action.payload.error;
        });
        builder.addCase(fetchadminLogin.rejected,(state, action)=>{
            state.status = 'failed';
            state.token = action.payload.token;
            state.error = 'Server Erorr';
            
        });
    }


});
export const { logOut } = loginSlice.actions;
export default loginSlice.reducer;