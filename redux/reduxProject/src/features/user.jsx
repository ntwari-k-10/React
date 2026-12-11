import {createSlice} from "@reduxjs/toolkit"

const useSlice=createSlice({
    name:"user",
    initialState:{value:{name:"",age:0,email:""}},
    reducers:{
        login:(state,action)=>{}
    }
})
