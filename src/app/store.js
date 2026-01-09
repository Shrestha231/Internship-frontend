import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
// import internshipReducer from "../features/internships/internshipSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    // internships: internshipReducer
  }
});
