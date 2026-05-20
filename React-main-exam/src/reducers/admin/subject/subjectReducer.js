import { createSlice } from "@reduxjs/toolkit";
import { getSubject,addSubject } from "../../../actions/admin/subjectAction";
import { setLoading,setError,setSuccess } from "../../../utils/reduxHelpers";


const initialState = {
    rows:[],
    totalCount:null,
    status:null,
    error:null
}
const subjectSlice = createSlice({
    name:'subject',
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder
            .addCase(getSubject.pending,setLoading)
            .addCase(getSubject.fulfilled,(state, action) => {
                const {totalCount,rows} = action.payload.data
                setSuccess(state,{totalCount,rows});
            })
            .addCase(getSubject.rejected,setError)
            
    }
})

export default subjectSlice.reducer;
