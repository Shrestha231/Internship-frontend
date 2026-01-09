import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

// Fetch recommendations for student
export const fetchRecommendations = createAsyncThunk(
  "internships/recommendations",
  async () => {
    const res = await api.get("/recommend");
    return res.data;
  }
);

const internshipSlice = createSlice({
  name: "internships",
  initialState: {
    recommendations: [],
    loading: false
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRecommendations.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchRecommendations.fulfilled, (state, action) => {
        state.recommendations = action.payload;
        state.loading = false;
      });
  }
});

export default internshipSlice.reducer;
