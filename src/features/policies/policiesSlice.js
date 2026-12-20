import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit';
import { policiesService } from './services/policiesService';

const initialState = {
  items: [],
  selectedItem: null,
  tuitionInfo: null,
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  currentRequestId: null,
  error: null,
};

export const fetchPoliciesAndTuition = createAsyncThunk(
  'policies/fetchAll',
  async (_, thunkAPI) => {
    try {
      return await policiesService.fetchPoliciesAndTuition({
        signal: thunkAPI.signal,
      });
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data || error.message || 'Không thể tải thông tin chính sách & học phí.'
      );
    }
  },
  {
    condition: (options, { getState }) => {
      if (options?.force) {
        return true;
      }
      const { status } = getState().policies;
      return status === 'idle' || status === 'failed';
    },
  }
);

const policiesSlice = createSlice({
  name: 'policies',
  initialState,
  reducers: {
    setSelectedPolicy(state, action) {
      state.selectedItem = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPoliciesAndTuition.pending, (state, action) => {
        state.status = 'loading';
        state.currentRequestId = action.meta.requestId;
        state.error = null;
      })
      .addCase(fetchPoliciesAndTuition.fulfilled, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) {
          return;
        }
        state.status = 'succeeded';
        state.currentRequestId = null;
        state.items = action.payload.policies;
        state.tuitionInfo = action.payload.tuitionInfo;
      })
      .addCase(fetchPoliciesAndTuition.rejected, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) {
          return;
        }
        state.currentRequestId = null;
        if (action.meta.aborted) {
          state.status = 'idle';
          return;
        }
        state.status = 'failed';
        state.error = action.payload || action.error?.message || 'Lỗi tải chính sách khóa học.';
      });
  },
});

export const { setSelectedPolicy } = policiesSlice.actions;

const selectPoliciesState = (state) => state.policies;

export const selectAllPolicies = (state) => selectPoliciesState(state).items;
export const selectTuitionInfo = (state) => selectPoliciesState(state).tuitionInfo;
export const selectPoliciesStatus = (state) => selectPoliciesState(state).status;
export const selectPoliciesError = (state) => selectPoliciesState(state).error;

export const selectCoursePolicies = createSelector([selectAllPolicies], (items) =>
  items.filter((item) => item.category === 'policy')
);

export const selectClassroomRules = createSelector([selectAllPolicies], (items) =>
  items.filter((item) => item.category === 'rule')
);

export default policiesSlice.reducer;
