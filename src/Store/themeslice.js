import { createSlice } from "@reduxjs/toolkit";

const themeslice=createSlice({
    name:"theme",
    initialState:{
        status:false
    },
    reducers:{
        darkmode:(state)=>{
            state.status=true

        },
        lightmode:(state)=>{
            state.status=false

        }
    }
    
})

export const {darkmode,lightmode} =themeslice.actions
export default themeslice.reducer