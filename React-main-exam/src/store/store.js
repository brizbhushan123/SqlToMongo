import { configureStore } from "@reduxjs/toolkit";
import authenticationSlice from "../reducers/admin/login/authenticationSlice";
import profileSlice from "../reducers/admin/profile/profileReducer";
import subjectSlice from "../reducers/admin/subject/subjectReducer"

const store = configureStore({
    reducer:{
        authentication:authenticationSlice,
        profile:profileSlice,
        subject:subjectSlice
    }
});

export default store;
