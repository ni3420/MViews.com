import { createSlice } from "@reduxjs/toolkit";

const authslice=createSlice({
    name:"auth",
    initialState:{
        userData:null,
        status:false

    },
    reducers:{
        Login:(state,action)=>{
            state.userData=action.payload
            state.status=true

        },
        Logout:(state)=>{
            state.userData=null
            state.status=false

        }
    }
})

export const {Login,Logout}=authslice.actions
export default authslice.reducer