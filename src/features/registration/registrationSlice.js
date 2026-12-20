import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { registrationService } from './services/registrationService';
import { CLASS_TYPES, DISCOUNT_TYPES } from '../../constants/brandConfig';

const initialState = {
  items: [],
  selectedItem: null,
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  isModalOpen: false,
  preselectedCourseId: 'course-beginner',
  preselectedClassType: CLASS_TYPES.GROUP,
  selectedDiscountType: DISCOUNT_TYPES.NONE,
};

export const submitConsultation = createAsyncThunk(
  'registration/submitConsultation',
  async (formPayload, thunkAPI) => {
    try {
      return await registrationService.submitConsultationPreview(formPayload, {
        signal: thunkAPI.signal,
      });
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data || error.message || 'Không thể gửi phiếu tham khảo.'
      );
    }
  }
);

const registrationSlice = createSlice({
  name: 'registration',
  initialState,
  reducers: {
    openRegistrationModal(state, action) {
      const payload = action.payload || {};
      state.isModalOpen = true;
      state.status = 'idle';
      state.error = null;
      state.selectedItem = null;
      if (payload.courseId) {
        state.preselectedCourseId = payload.courseId;
      }
      if (payload.classType) {
        state.preselectedClassType = payload.classType;
      }
      if (payload.discountType) {
        state.selectedDiscountType = payload.discountType;
      }
    },
    closeRegistrationModal(state) {
      state.isModalOpen = false;
      state.status = 'idle';
      state.error = null;
    },
    setSelectedDiscountType(state, action) {
      state.selectedDiscountType = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitConsultation.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(submitConsultation.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.selectedItem = action.payload;
        state.items.unshift(action.payload);
      })
      .addCase(submitConsultation.rejected, (state, action) => {
        if (action.meta.aborted) {
          return;
        }
        state.status = 'failed';
        state.error = action.payload || action.error?.message || 'Gửi thông tin thất bại.';
      });
  },
});

export const {
  openRegistrationModal,
  closeRegistrationModal,
  setSelectedDiscountType,
} = registrationSlice.actions;

const selectRegistrationState = (state) => state.registration;

export const selectIsRegistrationModalOpen = (state) =>
  selectRegistrationState(state).isModalOpen;
export const selectPreselectedCourseId = (state) =>
  selectRegistrationState(state).preselectedCourseId;
export const selectPreselectedClassType = (state) =>
  selectRegistrationState(state).preselectedClassType;
export const selectSelectedDiscountType = (state) =>
  selectRegistrationState(state).selectedDiscountType;
export const selectRegistrationStatus = (state) => selectRegistrationState(state).status;
export const selectRegistrationError = (state) => selectRegistrationState(state).error;
export const selectLastSubmission = (state) => selectRegistrationState(state).selectedItem;

export default registrationSlice.reducer;
