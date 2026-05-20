import { createAsyncThunk ,rejectWithValue} from '@reduxjs/toolkit';
import { adminApiWithToken } from '../../api/apiStore';
export const getSubject = createAsyncThunk('subject/subject', async (credentials) => {
    try {
        const response = await adminApiWithToken.get('/subject',{
            params: credentials
          });
        return response.data;
    } catch (error) {
              return error.response.data;

    }
});
export const addSubject = createAsyncThunk('subject/addSubject',async (credentials)=>{
try {
    const response = await adminApiWithToken.post(`/subject`,credentials);
    return response.data;
} catch (error) {
          return error.response.data;

}
})
export const editSubject = createAsyncThunk('subject/update', async(credentials)=>{
    try {
        const id = credentials._id
        const response = await adminApiWithToken.patch(`subject/${id}`,credentials);
        return response.data
        
    } catch (error) {
       return error.response.data;
    }
})
export const deleteSubect = createAsyncThunk('subject/delete',async (id)=>{
try {
    const response = await adminApiWithToken.delete(`/subject/${id}`)
    return response.data;
} catch (error) {
    return error.response.data;
}

})