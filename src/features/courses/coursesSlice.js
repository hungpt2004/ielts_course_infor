import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit';
import { coursesService } from './services/coursesService';
import { BRAND_CONFIG, CLASS_TYPES } from '../../constants/brandConfig';

const initialState = {
  items: [],
  selectedItem: null,
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  detailStatus: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  currentRequestId: null,
  currentDetailRequestId: null,
  error: null,
  filters: {
    levelGroup: 'all',
    searchQuery: '',
    classType: CLASS_TYPES.GROUP,
  },
  compareIds: [],
};

export const fetchCourses = createAsyncThunk(
  'courses/fetchAll',
  async (_, thunkAPI) => {
    try {
      return await coursesService.fetchAllCourses({ signal: thunkAPI.signal });
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data || error.message || 'Không thể tải danh sách khóa học.'
      );
    }
  },
  {
    condition: (options, { getState }) => {
      if (options?.force) {
        return true;
      }
      const { status } = getState().courses;
      return status === 'idle' || status === 'failed';
    },
  }
);

export const fetchCourseBySlug = createAsyncThunk(
  'courses/fetchBySlug',
  async (slug, thunkAPI) => {
    try {
      const course = await coursesService.fetchCourseBySlug(slug, {
        signal: thunkAPI.signal,
      });
      if (!course) {
        return thunkAPI.rejectWithValue('Không tìm thấy thông tin khóa học yêu cầu.');
      }
      return course;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data || error.message || 'Không thể tải chi tiết khóa học.'
      );
    }
  }
);

const coursesSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {
    setLevelGroupFilter(state, action) {
      state.filters.levelGroup = action.payload;
    },
    setSearchQueryFilter(state, action) {
      state.filters.searchQuery = action.payload;
    },
    setClassTypePreference(state, action) {
      state.filters.classType = action.payload;
    },
    resetCourseFilters(state) {
      state.filters.levelGroup = 'all';
      state.filters.searchQuery = '';
    },
    toggleCompareCourse(state, action) {
      const courseId = action.payload;
      const existingIndex = state.compareIds.indexOf(courseId);
      if (existingIndex !== -1) {
        state.compareIds.splice(existingIndex, 1);
        return;
      }
      if (state.compareIds.length < BRAND_CONFIG.MAX_COMPARE_COURSES) {
        state.compareIds.push(courseId);
      }
    },
    clearCompareCourses(state) {
      state.compareIds = [];
    },
    clearSelectedCourse(state) {
      state.selectedItem = null;
      state.detailStatus = 'idle';
      state.currentDetailRequestId = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCourses.pending, (state, action) => {
        state.status = 'loading';
        state.currentRequestId = action.meta.requestId;
        state.error = null;
      })
      .addCase(fetchCourses.fulfilled, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) {
          return;
        }
        state.status = 'succeeded';
        state.currentRequestId = null;
        state.items = action.payload;
      })
      .addCase(fetchCourses.rejected, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) {
          return;
        }
        state.currentRequestId = null;
        if (action.meta.aborted) {
          state.status = 'idle';
          return;
        }
        state.status = 'failed';
        state.error = action.payload || action.error?.message || 'Lỗi tải danh sách khóa học.';
      })
      .addCase(fetchCourseBySlug.pending, (state, action) => {
        state.detailStatus = 'loading';
        state.currentDetailRequestId = action.meta.requestId;
        state.error = null;
      })
      .addCase(fetchCourseBySlug.fulfilled, (state, action) => {
        if (state.currentDetailRequestId !== action.meta.requestId) {
          return;
        }
        state.detailStatus = 'succeeded';
        state.currentDetailRequestId = null;
        state.selectedItem = action.payload;
      })
      .addCase(fetchCourseBySlug.rejected, (state, action) => {
        if (state.currentDetailRequestId !== action.meta.requestId) {
          return;
        }
        state.currentDetailRequestId = null;
        if (action.meta.aborted) {
          state.detailStatus = 'idle';
          return;
        }
        state.detailStatus = 'failed';
        state.selectedItem = null;
        state.error = action.payload || action.error?.message || 'Lỗi tải chi tiết khóa học.';
      });
  },
});

export const {
  setLevelGroupFilter,
  setSearchQueryFilter,
  setClassTypePreference,
  resetCourseFilters,
  toggleCompareCourse,
  clearCompareCourses,
  clearSelectedCourse,
} = coursesSlice.actions;

const selectCoursesState = (state) => state.courses;

export const selectAllCourses = (state) => selectCoursesState(state).items;
export const selectSelectedCourse = (state) => selectCoursesState(state).selectedItem;
export const selectCoursesStatus = (state) => selectCoursesState(state).status;
export const selectCourseDetailStatus = (state) => selectCoursesState(state).detailStatus;
export const selectCoursesError = (state) => selectCoursesState(state).error;
export const selectCourseFilters = (state) => selectCoursesState(state).filters;
export const selectCompareCourseIds = (state) => selectCoursesState(state).compareIds;

export const selectFilteredCourses = createSelector(
  [selectAllCourses, selectCourseFilters],
  (courses, filters) => {
    const query = filters.searchQuery.trim().toLowerCase();

    return courses.filter((course) => {
      const matchesLevel =
        filters.levelGroup === 'all' || course.levelGroup === filters.levelGroup;

      if (!matchesLevel) {
        return false;
      }

      if (!query) {
        return true;
      }

      const searchableText = [
        course.name,
        course.subtitle,
        course.outputBand,
        course.entryLevelShort,
        ...course.targetOverview,
        ...course.learningOutcomes,
      ]
        .join(' ')
        .toLowerCase();

      return searchableText.includes(query);
    });
  }
);

export const selectComparedCourses = createSelector(
  [selectAllCourses, selectCompareCourseIds],
  (courses, compareIds) => courses.filter((course) => compareIds.includes(course.id))
);

export default coursesSlice.reducer;
