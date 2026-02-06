// import {configureStore} from "@reduxjs/toolkit";
// import authReducer from "./features/authSlic"
// export const store=configureStore({
//     reducer:{
//        reducer:{
//            auth:authReducer
//        }
//     }
// })



import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./features/authSlic";

export const store = configureStore({
  reducer: {
    auth: authReducer, // ✅ CORRECT
  },
});
