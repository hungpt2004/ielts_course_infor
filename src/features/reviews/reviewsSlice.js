import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit';
import { reviewsService } from './services/reviewsService';

const initialState = {
  items: [],
  selectedItem: null,
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  currentRequestId: null,
  error: null,
  activeCourseFilter: 'all',
};

export const fetchReviews = createAsyncThunk(
  'reviews/fetchAll',
  async (_, thunkAPI) => {
    try {
      return await reviewsService.fetchAllReviews({ signal: thunkAPI.signal });
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data || error.message || 'Không thể tải danh sách feedback học viên.'
      );
    }
  },
  {
    condition: (options, { getState }) => {
      if (options?.force) {
        return true;
      }
      const { status } = getState().reviews;
      return status === 'idle' || status === 'failed';
    },
  }
);

const reviewsSlice = createSlice({
  name: 'reviews',
  initialState,
  reducers: {
    setActiveReviewCourseFilter(state, action) {
      state.activeCourseFilter = action.payload;
    },
    selectReviewItem(state, action) {
      state.selectedItem = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchReviews.pending, (state, action) => {
        state.status = 'loading';
        state.currentRequestId = action.meta.requestId;
        state.error = null;
      })
      .addCase(fetchReviews.fulfilled, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) {
          return;
        }
        state.status = 'succeeded';
        state.currentRequestId = null;
        state.items = action.payload;
      })
      .addCase(fetchReviews.rejected, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) {
          return;
        }
        state.currentRequestId = null;
        if (action.meta.aborted) {
          state.status = 'idle';
          return;
        }
        state.status = 'failed';
        state.error = action.payload || action.error?.message || 'Lỗi tải feedback học viên.';
      });
  },
});

export const { setActiveReviewCourseFilter, selectReviewItem } = reviewsSlice.actions;

const selectReviewsState = (state) => state.reviews;

export const selectAllReviews = (state) => selectReviewsState(state).items;
export const selectReviewsStatus = (state) => selectReviewsState(state).status;
export const selectReviewsError = (state) => selectReviewsState(state).error;
export const selectActiveReviewCourseFilter = (state) =>
  selectReviewsState(state).activeCourseFilter;

export const selectFilteredReviews = createSelector(
  [selectAllReviews, selectActiveReviewCourseFilter],
  (reviews, activeCourseFilter) => {
    if (activeCourseFilter === 'all') {
      return reviews;
    }
    return reviews.filter((review) => review.courseSlug === activeCourseFilter);
  }
);

export default reviewsSlice.reducer;
