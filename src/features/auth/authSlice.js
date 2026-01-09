import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

export const loginUser = createAsyncThunk(
  "auth/login",
  async (data) => {
    const res = await api.post("/auth/login", data);
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("role", res.data.role);
    return res.data;
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    role: localStorage.getItem("role") || null
  },
  reducers: {
    logout: (state) => {
      localStorage.clear();
      state.role = null;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(loginUser.fulfilled, (state, action) => {
      state.role = action.payload.role;
    });
  }
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
