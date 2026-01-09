import { combineReducers } from "@reduxjs/toolkit";
import { authApi } from "../feature/api/authApi";
import { employeeApi } from "../feature/api/employeeApi";



const rootReducer=combineReducers({
    [authApi.reducerPath]:authApi.reducer,
    
    [employeeApi.reducerPath]:employeeApi.reducer,
    
})

export default rootReducer