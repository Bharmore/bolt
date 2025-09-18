import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { apiService } from '../../utils/api';

export const fetchMatches = createAsyncThunk(
  'matches/fetchMatches',
  async (params, { rejectWithValue }) => {
    try {
      const data = await apiService.getMatches(params);
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchMatchById = createAsyncThunk(
  'matches/fetchMatchById',
  async (id, { rejectWithValue }) => {
    try {
      const data = await apiService.getMatchById(id);
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  matches: [],
  selectedMatch: null,
  loading: false,
  error: null,
  filters: {
    status: 'all', // all, live, upcoming, completed
    competition: null,
  },
};

const matchesSlice = createSlice({
  name: 'matches',
  initialState,
  reducers: {
    setSelectedMatch: (state, action) => {
      state.selectedMatch = action.payload;
    },
    updateMatch: (state, action) => {
      const index = state.matches.findIndex(match => match.id === action.payload.id);
      if (index !== -1) {
        state.matches[index] = { ...state.matches[index], ...action.payload };
      }
      if (state.selectedMatch?.id === action.payload.id) {
        state.selectedMatch = { ...state.selectedMatch, ...action.payload };
      }
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMatches.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMatches.fulfilled, (state, action) => {
        state.loading = false;
        state.matches = action.payload;
      })
      .addCase(fetchMatches.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchMatchById.fulfilled, (state, action) => {
        state.selectedMatch = action.payload;
      });
  },
});

export const { setSelectedMatch, updateMatch, setFilters, clearError } = matchesSlice.actions;
export default matchesSlice.reducer;