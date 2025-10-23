import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import sessionStorage from "redux-persist/lib/storage/session"; // sessionStorage

import userReducer from "./slice"; 

//  Persist config for sessionStorage with whitelist
const userPersistConfig = {
  key: "user",        // key in sessionStorage
  storage: sessionStorage,
  whitelist: [
    "isShowSignupForm",
    "isShowLoginForm",
    "userEmail",
    "isShowSendCodePage",
    "isShowpasswordPage",
    "isShowResendPOpup",
    "isAuthenticated",
    "emailMsg"
  ]
};

// Wrap reducer with persistReducer
   const persistedUserReducer=persistReducer(userPersistConfig,userReducer)

// Combine reducers
const rootReducer = combineReducers({
  user: persistedUserReducer
});

// Configure store
export const store =     configureStore({
      reducer:rootReducer
})

// Persistor to use in PersistGate
export const persistor = persistStore(store)
