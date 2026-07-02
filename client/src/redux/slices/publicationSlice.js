import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import publicationService from '../../services/publicationService';

const initialState = {
  publications: [],
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: '',
};

// Create new publication
export const createPublication = createAsyncThunk(
  'publications/create',
  async (publicationData, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user.token;
      return await publicationService.createPublication(publicationData, token);
    } catch (error) {
      const message =
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get publications
export const getPublications = createAsyncThunk(
  'publications/getAll',
  async (_, thunkAPI) => {
    try {
      return await publicationService.getPublications();
    } catch (error) {
      const message =
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

export const deletePublication = createAsyncThunk(
  'publications/delete',
  async (id, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user.token;
      return await publicationService.deletePublication(id, token);
    } catch (error) {
      const message =
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

export const publicationSlice = createSlice({
  name: 'publication',
  initialState,
  reducers: {
    reset: (state) => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(createPublication.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createPublication.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.publications.push(action.payload.data);
      })
      .addCase(createPublication.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(getPublications.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getPublications.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.publications = action.payload.data;
      })
      .addCase(getPublications.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(deletePublication.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deletePublication.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.publications = state.publications.filter(
          (pub) => pub._id !== action.payload.id // Check if payload returns id
        );
      })
      .addCase(deletePublication.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export const { reset } = publicationSlice.actions;
export default publicationSlice.reducer;
