import {configureStore} from "@reduxjs/toolkit"
import authreducer from "./authslice"
import themereducer from "./themeslice"

export const store=configureStore({
    reducer:{
        auth:authreducer,
        theme:themereducer
    }
})