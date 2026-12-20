import { combineReducers } from '@reduxjs/toolkit';
import coursesReducer from '../features/courses/coursesSlice';
import reviewsReducer from '../features/reviews/reviewsSlice';
import policiesReducer from '../features/policies/policiesSlice';
import registrationReducer from '../features/registration/registrationSlice';

const rootReducer = combineReducers({
  courses: coursesReducer,
  reviews: reviewsReducer,
  policies: policiesReducer,
  registration: registrationReducer,
});

export default rootReducer;
